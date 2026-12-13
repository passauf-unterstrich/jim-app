// Shared data contract between the chat connector (Deno) and the app (browser).
// Everything the chat writes is validated here before it reaches the database.
import { z } from 'zod';

const text = (max: number) => z.string().trim().max(max);
const line = (max = 160) => z.string().trim().min(1).max(max);
const slug = z
	.string()
	.trim()
	.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'kebab-case, z. B. "knee-pushup"')
	.max(60);

// ------------------------------------------------------------ body language
// A small fixed vocabulary for the five body points. Learned once, then one
// word per point is enough to know what to do.
export const BODY = {
	feet: {
		verwurzelt: 'Ferse, Großzehen- und Kleinzehenballen drücken in den Boden.',
		federnd: 'Auf den Fußballen, Fersen leicht, bereit zum Abdrücken.',
		locker: 'Füße entspannt, sie tragen nichts.'
	},
	core: {
		fest: 'Wie vor einem Schlag in den Bauch: Spannung rundherum, Luft dahinter halten.',
		aktiv: 'Rippen leicht nach unten, Bauchnabel sanft rein, normal weiteratmen.',
		locker: 'Komplett loslassen und in den Bauch atmen.'
	},
	shoulders: {
		gesetzt: 'Schulterblätter nach hinten unten, „in die Gesäßtaschen“.',
		weit: 'Schulterblätter um den Brustkorb nach vorn schieben, oberer Rücken rund.',
		hoch: 'Arme über Kopf, Schultern aktiv Richtung Ohren.',
		locker: 'Schultern hängen schwer, weg von den Ohren.'
	},
	hands: {
		gerade: 'Handgelenk in Verlängerung des Unterarms, nicht abknicken.',
		haken: 'Griff mit Zughilfe oder Haken, Finger nur locker, sie müssen nicht halten.',
		locker: 'Hände entspannt, kein fester Griff.'
	},
	breath: {
		halten: 'Vor der schweren Phase einatmen und kurz halten, oben ausatmen.',
		kraft: 'Ausatmen in der anstrengenden Phase, einatmen in der leichten.',
		lang: 'Lang und ruhig ausatmen, mit jedem Ausatmen etwas tiefer.',
		frei: 'Gleichmäßig weiteratmen, nie die Luft anhalten.'
	}
} as const;

export type BodyPoint = keyof typeof BODY;
export const BODY_POINTS = Object.keys(BODY) as BodyPoint[];
export const BODY_LABEL: Record<BodyPoint, string> = {
	feet: 'Füße',
	core: 'Bauch',
	shoulders: 'Schultern',
	hands: 'Hände',
	breath: 'Atmung'
};

const keysOf = <T extends Record<string, unknown>>(o: T) =>
	Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];

export const Body = z
	.object({
		feet: z.enum(keysOf(BODY.feet)).optional(),
		core: z.enum(keysOf(BODY.core)).optional(),
		shoulders: z.enum(keysOf(BODY.shoulders)).optional(),
		hands: z.enum(keysOf(BODY.hands)).optional(),
		breath: z.enum(keysOf(BODY.breath)).optional()
	})
	.describe('One fixed state per body point. Leave a point out when it does not matter.');

// Which sensitive structure an exercise loads. Used to find alternatives.
export const STRESS = {
	wrist_ext: 'Handgelenk gestreckt unter Last',
	grip: 'Griff und Finger',
	elbow: 'Ellbogen unter Last',
	overhead: 'Schulter über Kopf',
	impact: 'Sprünge und Aufprall',
	spine: 'Last auf der Wirbelsäule'
} as const;
export const Stress = z.enum(keysOf(STRESS));

// Target muscles. Regions match the tappable areas of the body in the app;
// some regions are split (chest top/middle/bottom, back wide/middle).
export const MUSCLES = {
	'chest-upper': 'Brust oben',
	'chest-mid': 'Brust Mitte',
	'chest-lower': 'Brust unten',
	'delt-front': 'Schulter vorne',
	'delt-side': 'Schulter seitlich',
	'delt-rear': 'Schulter hinten',
	lats: 'Breiter Rücken',
	'mid-back': 'Mittlerer Rücken',
	traps: 'Trapez',
	'lower-back': 'Unterer Rücken',
	biceps: 'Bizeps',
	brachialis: 'Armbeuger unter dem Bizeps',
	'triceps-long': 'Trizeps, langer Kopf',
	'triceps-lateral': 'Trizeps außen',
	grip: 'Griffkraft',
	wrist: 'Handgelenk',
	'abs-upper': 'Bauch oben',
	'abs-lower': 'Bauch unten',
	obliques: 'Seitlicher Bauch',
	glutes: 'Gesäß',
	quads: 'Oberschenkel vorne',
	'ham-hip': 'Beinbeuger über die Hüfte',
	'ham-knee': 'Beinbeuger über das Knie',
	adductors: 'Oberschenkel innen',
	abductors: 'Hüfte außen',
	calves: 'Wade, mit gestrecktem Bein trainiert',
	soleus: 'Tiefe Wade, mit gebeugtem Knie trainiert',
	neck: 'Nacken'
} as const;
export type MuscleId = keyof typeof MUSCLES;
export const Muscle = z.enum(keysOf(MUSCLES));

/**
 * Tappable body regions. Where training can really shift the emphasis inside a
 * muscle, the region has parts; the app shows "Alle" first, then the parts.
 */
export const REGIONS: { id: string; label: string; parts: { id: MuscleId; label: string }[] }[] = [
	{
		id: 'chest',
		label: 'Brust',
		parts: [
			{ id: 'chest-upper', label: 'Oben' },
			{ id: 'chest-mid', label: 'Mitte' },
			{ id: 'chest-lower', label: 'Unten' }
		]
	},
	{
		id: 'front-deltoids',
		label: 'Schulter',
		parts: [
			{ id: 'delt-front', label: 'Vorne' },
			{ id: 'delt-side', label: 'Seitlich' }
		]
	},
	{ id: 'back-deltoids', label: 'Schulter hinten', parts: [{ id: 'delt-rear', label: 'Hinten' }] },
	{
		id: 'upper-back',
		label: 'Oberer Rücken',
		parts: [
			{ id: 'lats', label: 'Breit' },
			{ id: 'mid-back', label: 'Mitte' }
		]
	},
	{ id: 'trapezius', label: 'Trapez', parts: [{ id: 'traps', label: 'Trapez' }] },
	{ id: 'lower-back', label: 'Unterer Rücken', parts: [{ id: 'lower-back', label: 'Unten' }] },
	{
		id: 'biceps',
		label: 'Bizeps',
		parts: [
			{ id: 'biceps', label: 'Bizeps' },
			{ id: 'brachialis', label: 'Darunter' }
		]
	},
	{
		id: 'triceps',
		label: 'Trizeps',
		parts: [
			{ id: 'triceps-long', label: 'Lang' },
			{ id: 'triceps-lateral', label: 'Außen' }
		]
	},
	{
		id: 'forearm',
		label: 'Unterarme',
		parts: [
			{ id: 'grip', label: 'Griff' },
			{ id: 'wrist', label: 'Handgelenk' }
		]
	},
	{
		id: 'abs',
		label: 'Bauch',
		parts: [
			{ id: 'abs-upper', label: 'Oben' },
			{ id: 'abs-lower', label: 'Unten' }
		]
	},
	{ id: 'obliques', label: 'Seitlicher Bauch', parts: [{ id: 'obliques', label: 'Seitlich' }] },
	{ id: 'gluteal', label: 'Gesäß', parts: [{ id: 'glutes', label: 'Gesäß' }] },
	{ id: 'quadriceps', label: 'Oberschenkel vorne', parts: [{ id: 'quads', label: 'Vorne' }] },
	{
		id: 'hamstring',
		label: 'Beinbeuger',
		parts: [
			{ id: 'ham-hip', label: 'Hüfte' },
			{ id: 'ham-knee', label: 'Knie' }
		]
	},
	{ id: 'adductor', label: 'Oberschenkel innen', parts: [{ id: 'adductors', label: 'Innen' }] },
	{ id: 'abductors', label: 'Hüfte außen', parts: [{ id: 'abductors', label: 'Außen' }] },
	{
		id: 'calves',
		label: 'Waden',
		parts: [
			{ id: 'calves', label: 'Gestreckt' },
			{ id: 'soleus', label: 'Gebeugt' }
		]
	},
	{ id: 'neck', label: 'Nacken', parts: [{ id: 'neck', label: 'Nacken' }] }
];

// ------------------------------------------------------------ exercise
export const Exercise = z.object({
	id: slug,
	name: line(60),
	kind: z.enum(['reps', 'time']).describe('Counted in repetitions or held/done for seconds'),
	load: z.boolean().default(false).describe('Takes extra weight that Jim should track'),
	per_side: z.boolean().default(false).describe('Done for each side; plan items inherit this'),
	increment: z.number().min(0.5).max(20).optional().describe('Next weight step in kg'),
	equipment: text(80).default(''),
	idea: line(180).describe(
		'The idea in one sentence: a picture in the head plus the purpose, e.g. "Wie ein Z am Boden sitzen: beide Knie im rechten Winkel. Dehnt die Hüfte von innen und außen." Shown first, big.'
	),
	short: line(200).describe('One sentence: what it is and why it is in the plan'),
	body: Body,
	focus: z
		.array(line(90))
		.min(1)
		.max(5)
		.describe('The most important cues, one short imperative line each. The first is shown by default.'),
	steps: z.array(line(240)).min(2).max(7),
	feel: text(160).default('').describe('Where it should be felt'),
	mistakes: z
		.array(z.object({ wrong: line(120), fix: line(160) }))
		.max(5)
		.default([]),
	stop: text(200).default('').describe('Warning sign that ends the set'),
	stress: z.array(Stress).max(4).default([]),
	tag: z
		.enum(['klassiker', 'geheimtipp'])
		.optional()
		.describe('klassiker = proven standard; geheimtipp = creative, highly effective, less known'),
	muscles: z.array(Muscle).max(4).default([]).describe('Main target muscles, most important first'),
	easier: slug.optional().describe('Regression, e.g. knee push-up for push-up'),
	harder: slug.optional().describe('Progression'),
	home: slug.optional().describe('Alternative without gym equipment'),
	photo: z
		.boolean()
		.default(false)
		.describe('Start and end photo exist in the app. Leave false for new exercises.')
});
export type ExerciseT = z.infer<typeof Exercise>;

// ------------------------------------------------------------ plan
export const Item = z.object({
	exercise: slug,
	reps: text(12).optional().describe('e.g. "10" or "8–10"'),
	seconds: z.number().int().min(5).max(3600).optional(),
	per_side: z.boolean().optional(),
	weight: z.number().min(0).max(400).optional().describe('Start suggestion in kg; Jim adapts from logs'),
	note: text(200).optional()
});
export type ItemT = z.infer<typeof Item>;

export const BLOCK_KINDS = ['warmup', 'strength', 'backyard', 'stretch'] as const;
export const Block = z
	.object({
		kind: z.enum(BLOCK_KINDS),
		title: line(60),
		rounds: z.number().int().min(1).max(10),
		rest_s: z.number().int().min(0).max(600).default(0).describe('Rest after each round'),
		round_s: z
			.number()
			.int()
			.min(60)
			.max(900)
			.optional()
			.describe('backyard: fixed clock per round, the time left is rest'),
		note: text(240).optional(),
		items: z.array(Item).min(1).max(8)
	})
	.describe(
		'A circuit: do the items in order, that is one round. strength with 2 items = superset. backyard = quota per round_s clock.'
	);
export type BlockT = z.infer<typeof Block>;

export const Workout = z.object({
	id: z
		.string()
		.trim()
		.regex(/^[A-Z]$/),
	title: line(40),
	subtitle: text(120).default(''),
	minutes: z.number().int().min(10).max(120),
	blocks: z.array(Block).min(1).max(10)
});
export type WorkoutT = z.infer<typeof Workout>;

export const Routine = z.object({
	id: slug,
	title: line(40),
	when: text(80).default(''),
	note: text(240).optional(),
	items: z.array(Item).min(1).max(14)
});
export type RoutineT = z.infer<typeof Routine>;

export const Phase = z.object({
	name: line(30),
	until_session: z
		.number()
		.int()
		.min(1)
		.max(200)
		.describe('Phase lasts up to and including this session number'),
	focus: line(300)
});

export const Plan = z.object({
	name: line(60),
	goal: text(400).default(''),
	phases: z.array(Phase).min(1).max(8),
	/** Rotation order; the next workout follows the last one done. */
	workouts: z.array(Workout).min(1).max(6),
	routines: z.array(Routine).max(6).default([]),
	away: Workout.optional().describe('Short home programme without equipment, shown during away periods')
});
export type PlanT = z.infer<typeof Plan>;

// ------------------------------------------------------------ logs
export const SetLog = z.object({
	exercise: slug,
	set_index: z.number().int().min(0).max(30),
	reps: z.number().int().min(0).max(500).optional(),
	seconds: z.number().int().min(0).max(3600).optional(),
	weight: z.number().min(0).max(400).optional(),
	note: text(120).optional()
});

export const Pain = z.object({
	elbow: z.number().int().min(0).max(10).optional(),
	wrist: z.number().int().min(0).max(10).optional(),
	finger: z.number().int().min(0).max(10).optional()
});
export type PainT = z.infer<typeof Pain>;
