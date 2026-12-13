// English for the fixed vocabulary: body cues, regions, splits.
import type { BodyPoint } from '#shared/schema.ts';

export const BODY_LABEL_EN: Record<BodyPoint, string> = {
	feet: 'Feet',
	core: 'Core',
	shoulders: 'Shoulders',
	hands: 'Hands',
	breath: 'Breath'
};

/** [cue word, what it means], keyed by the German word stored in the data. */
export const BODY_EN = {
	feet: {
		verwurzelt: ['rooted', 'Heel, big-toe ball and little-toe ball press into the floor.'],
		federnd: ['springy', 'On the balls of the feet, heels light, ready to push off.'],
		locker: ['loose', 'Feet relaxed, they carry nothing.']
	},
	core: {
		fest: ['braced', 'As if bracing for a punch: tension all around, hold the air behind it.'],
		aktiv: ['active', 'Ribs slightly down, navel gently in, keep breathing normally.'],
		locker: ['loose', 'Let go completely and breathe into the belly.']
	},
	shoulders: {
		gesetzt: ['set', 'Shoulder blades back and down, "into your back pockets".'],
		weit: ['wide', 'Push the shoulder blades forward around the ribcage, upper back round.'],
		hoch: ['up', 'Arms overhead, shoulders actively towards the ears.'],
		locker: ['loose', 'Shoulders hang heavy, away from the ears.']
	},
	hands: {
		gerade: ['straight', 'Wrist in line with the forearm, do not bend it back.'],
		haken: ['hooked', 'Grip with straps or hooks, fingers only loose, they do not have to hold.'],
		locker: ['loose', 'Hands relaxed, no tight grip.']
	},
	breath: {
		halten: ['hold', 'Breathe in before the hard part and hold briefly, breathe out at the top.'],
		kraft: ['power', 'Breathe out in the hard phase, in during the easy one.'],
		lang: ['long', 'Long, calm exhales, a little deeper with each one.'],
		frei: ['free', 'Keep breathing evenly, never hold your breath.']
	}
} as const;

export const REGION_EN: Record<string, string> = {
	chest: 'Chest',
	'front-deltoids': 'Shoulders',
	'back-deltoids': 'Rear shoulders',
	'upper-back': 'Upper back',
	trapezius: 'Traps',
	'lower-back': 'Lower back',
	biceps: 'Biceps',
	triceps: 'Triceps',
	forearm: 'Forearms',
	abs: 'Abs',
	obliques: 'Obliques',
	gluteal: 'Glutes',
	quadriceps: 'Quads',
	hamstring: 'Hamstrings',
	adductor: 'Inner thighs',
	abductors: 'Outer hips',
	calves: 'Calves',
	neck: 'Neck'
};

/** Sub-levels, keyed region/part. */
export const PART_EN: Record<string, string> = {
	'chest/chest-upper': 'Upper',
	'chest/chest-mid': 'Middle',
	'chest/chest-lower': 'Lower',
	'front-deltoids/delt-front': 'Front',
	'front-deltoids/delt-side': 'Side',
	'back-deltoids/delt-rear': 'Rear',
	'upper-back/lats': 'Wide',
	'upper-back/mid-back': 'Middle',
	'trapezius/traps': 'Traps',
	'lower-back/lower-back': 'Lower',
	'biceps/biceps': 'Biceps',
	'biceps/brachialis': 'Underneath',
	'triceps/triceps-long': 'Long',
	'triceps/triceps-lateral': 'Outer',
	'forearm/grip': 'Grip',
	'forearm/wrist': 'Wrist',
	'abs/abs-upper': 'Upper',
	'abs/abs-lower': 'Lower',
	'obliques/obliques': 'Sides',
	'gluteal/glutes': 'Glutes',
	'quadriceps/quads': 'Front',
	'hamstring/ham-hip': 'Hip',
	'hamstring/ham-knee': 'Knee',
	'adductor/adductors': 'Inner',
	'abductors/abductors': 'Outer',
	'calves/calves': 'Straight',
	'calves/soleus': 'Bent',
	'neck/neck': 'Neck'
};

/** Split, day and region names by their German label (workout titles are saved as text). */
export const DAY_EN: Record<string, string> = {
	'Push Pull Beine': 'Push Pull Legs',
	Arnold: 'Arnold',
	'Oben / Unten': 'Upper / Lower',
	Ganzkörper: 'Full body',
	Push: 'Push',
	Pull: 'Pull',
	Beine: 'Legs',
	Brust: 'Chest',
	Rücken: 'Back',
	Schultern: 'Shoulders',
	Arme: 'Arms',
	Oberkörper: 'Upper body',
	Unterkörper: 'Lower body',
	Workout: 'Workout',
	Schulter: 'Shoulders',
	'Schulter hinten': 'Rear shoulders',
	'Oberer Rücken': 'Upper back',
	Trapez: 'Traps',
	'Unterer Rücken': 'Lower back',
	Bizeps: 'Biceps',
	Trizeps: 'Triceps',
	Unterarme: 'Forearms',
	Bauch: 'Abs',
	'Seitlicher Bauch': 'Obliques',
	Gesäß: 'Glutes',
	'Oberschenkel vorne': 'Quads',
	Beinbeuger: 'Hamstrings',
	'Oberschenkel innen': 'Inner thighs',
	'Hüfte außen': 'Outer hips',
	Waden: 'Calves',
	Nacken: 'Neck'
};
