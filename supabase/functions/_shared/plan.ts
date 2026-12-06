// Jim's starting plan: the "Ankommen" version of the first block.
// The chat changes it later via update_plan; every change becomes a new version.
import type { z } from 'zod';
import type { Plan } from './schema.ts';

type In = z.input<typeof Plan>;

export const START_PLAN: In = {
	name: 'Winterblock 2026/27',
	goal: 'In 8 Wochen athletisch fit, solide und stark: drei volle Backyard-Runden, ruhigere Gelenke und Sehnen, messbar beweglicher, kein Verletzungsrisiko. Brust, Schultern und Arme solide ausbauen, Beine fit und stabil, Rücken stärken. Athletisch, nicht Bodybuilder.',
	phases: [
		{
			name: 'Ankommen',
			until_session: 8,
			focus:
				'Leicht und sauber. 3 Wiederholungen Reserve, Technik lernen, 2 Backyard-Runden. Ziel: jede Runde in unter 3 Minuten.'
		},
		{
			name: 'Aufbauen',
			until_session: 18,
			focus:
				'1–2 Wiederholungen Reserve, Gewichte steigen, 3 Backyard-Runden, weniger Unterstützung beim Klimmzug.'
		},
		{
			name: 'Verdichten',
			until_session: 25,
			focus: 'Letzter Satz knapp ans Limit, 3–4 Runden, erste Zusatzgewichte im Pensum.'
		},
		{ name: 'Test', until_session: 28, focus: 'Weniger Sätze, Backyard bis zum Ende, Tests wiederholen.' }
	],
	workouts: [
		{
			id: 'A',
			title: 'Drücken und Beine',
			subtitle: 'Brust, Beine, hintere Schulter',
			minutes: 60,
			blocks: [
				{
					kind: 'warmup',
					title: 'Aufwärmen',
					rounds: 1,
					items: [
						{ exercise: 'row-easy', seconds: 180 },
						{ exercise: 'wrist-prep', seconds: 60 },
						{ exercise: 'arm-circles', reps: '10' },
						{ exercise: 'worlds-greatest', reps: '4' },
						{ exercise: 'scap-pushup', reps: '10' }
					]
				},
				{
					kind: 'strength',
					title: 'Supersatz 1',
					rounds: 3,
					rest_s: 60,
					note: 'Gewicht so wählen, dass noch 3 Wiederholungen gingen.',
					items: [
						{ exercise: 'db-bench', reps: '10', weight: 10 },
						{ exercise: 'chest-supported-row', reps: '10', weight: 10 }
					]
				},
				{
					kind: 'strength',
					title: 'Supersatz 2',
					rounds: 3,
					rest_s: 45,
					items: [
						{ exercise: 'goblet-squat', reps: '10', weight: 12 },
						{ exercise: 'face-pull', reps: '15', weight: 10 }
					]
				},
				{
					kind: 'strength',
					title: 'Supersatz 3',
					rounds: 2,
					rest_s: 30,
					items: [
						{ exercise: 'cable-fly', reps: '12', weight: 5 },
						{ exercise: 'dead-bug', reps: '6' }
					]
				},
				{
					kind: 'backyard',
					title: 'Backyard',
					rounds: 2,
					round_s: 300,
					note: 'Pensum sauber abarbeiten, die Restzeit ist Pause.',
					items: [
						{ exercise: 'assisted-pullup', reps: '6', note: 'Unterstützung so, dass 10 gingen' },
						{ exercise: 'knee-pushup', reps: '8' },
						{ exercise: 'box-squat', reps: '10' },
						{ exercise: 'row-sprint', reps: '150 m' }
					]
				},
				{
					kind: 'stretch',
					title: 'Fokus-Dehnen',
					rounds: 1,
					items: [
						{ exercise: 'couch-stretch', seconds: 60 },
						{ exercise: 'pec-doorway', seconds: 45 },
						{ exercise: 'sleeper-stretch', seconds: 45 }
					]
				}
			]
		},
		{
			id: 'B',
			title: 'Ziehen und Hüfte',
			subtitle: 'Rücken, Beinrückseite, Arme',
			minutes: 60,
			blocks: [
				{
					kind: 'warmup',
					title: 'Aufwärmen',
					rounds: 1,
					items: [
						{ exercise: 'bike-easy', seconds: 180 },
						{ exercise: 'wrist-prep', seconds: 60 },
						{ exercise: 'cat-cow', reps: '8' },
						{ exercise: 'glute-bridge', reps: '12' },
						{ exercise: 'ankle-rocks', reps: '8' }
					]
				},
				{
					kind: 'strength',
					title: 'Supersatz 1',
					rounds: 3,
					rest_s: 60,
					note: 'Gewicht so wählen, dass noch 3 Wiederholungen gingen.',
					items: [
						{ exercise: 'lat-pulldown', reps: '10', weight: 30 },
						{ exercise: 'db-rdl', reps: '10', weight: 12 }
					]
				},
				{
					kind: 'strength',
					title: 'Supersatz 2',
					rounds: 3,
					rest_s: 45,
					items: [
						{ exercise: 'cable-row', reps: '12', weight: 25 },
						{ exercise: 'dead-bug', reps: '6' }
					]
				},
				{
					kind: 'strength',
					title: 'Supersatz 3',
					rounds: 2,
					rest_s: 30,
					items: [
						{ exercise: 'hammer-curl', reps: '12', weight: 6 },
						{ exercise: 'rope-pushdown', reps: '12', weight: 10 }
					]
				},
				{
					kind: 'backyard',
					title: 'Backyard',
					rounds: 2,
					round_s: 300,
					items: [
						{ exercise: 'step-up', reps: '6' },
						{ exercise: 'incline-pushup', reps: '10' },
						{ exercise: 'kb-deadlift', reps: '10', weight: 16 },
						{ exercise: 'row-sprint', reps: '150 m' }
					]
				},
				{
					kind: 'stretch',
					title: 'Fokus-Dehnen',
					rounds: 1,
					items: [
						{ exercise: 'jefferson-curl', reps: '6', weight: 4 },
						{ exercise: 'pails-hip', seconds: 60 },
						{ exercise: 'forearm-flexor-stretch', seconds: 45 }
					]
				}
			]
		},
		{
			id: 'C',
			title: 'Athletik',
			subtitle: 'Ganzer Körper, obere Brust, Puls',
			minutes: 60,
			blocks: [
				{
					kind: 'warmup',
					title: 'Aufwärmen',
					rounds: 1,
					items: [
						{ exercise: 'row-easy', seconds: 180 },
						{ exercise: 'wrist-prep', seconds: 60 },
						{ exercise: 'worlds-greatest', reps: '4' },
						{ exercise: 'glute-bridge', reps: '10' },
						{ exercise: 'kb-deadlift', reps: '8', weight: 12 }
					]
				},
				{
					kind: 'strength',
					title: 'Supersatz 1',
					rounds: 3,
					rest_s: 60,
					items: [
						{ exercise: 'reverse-lunge', reps: '8', weight: 6 },
						{ exercise: 'landmine-press', reps: '8', per_side: true, weight: 0, note: 'Nur die Stange' }
					]
				},
				{
					kind: 'strength',
					title: 'Supersatz 2',
					rounds: 3,
					rest_s: 45,
					items: [
						{ exercise: 'hip-thrust', reps: '12', weight: 20 },
						{ exercise: 'pallof', reps: '10', weight: 7.5 }
					]
				},
				{
					kind: 'strength',
					title: 'Supersatz 3',
					rounds: 2,
					rest_s: 30,
					items: [
						{ exercise: 'db-incline-press', reps: '10', weight: 8 },
						{ exercise: 'face-pull', reps: '15', weight: 10 }
					]
				},
				{
					kind: 'backyard',
					title: 'Backyard',
					rounds: 2,
					round_s: 300,
					items: [
						{ exercise: 'kb-swing', reps: '12', weight: 12 },
						{ exercise: 'assisted-pullup', reps: '6' },
						{ exercise: 'box-squat', reps: '12' },
						{ exercise: 'knee-pushup', reps: '8' }
					]
				},
				{
					kind: 'stretch',
					title: 'Fokus-Dehnen',
					rounds: 1,
					items: [
						{ exercise: 'cossack-squat', reps: '6' },
						{ exercise: 'elbow-ext-door', seconds: 45 },
						{ exercise: 'deep-squat-hold', seconds: 60 }
					]
				}
			]
		},
		{
			id: 'D',
			title: 'Locker',
			subtitle: 'Ruhiger Puls und lange Mobilität, für müde Tage',
			minutes: 45,
			blocks: [
				{
					kind: 'warmup',
					title: 'Puls',
					rounds: 1,
					items: [{ exercise: 'bike-easy', seconds: 1500, note: 'Oder Rudern locker' }]
				},
				{
					kind: 'stretch',
					title: 'Mobilität',
					rounds: 1,
					items: [
						{ exercise: 'worlds-greatest', reps: '5' },
						{ exercise: 'couch-stretch', seconds: 60 },
						{ exercise: 'hip-9090', seconds: 60 },
						{ exercise: 'open-book', reps: '6' },
						{ exercise: 'sleeper-stretch', seconds: 45 },
						{ exercise: 'forearm-flexor-stretch', seconds: 45 },
						{ exercise: 'legs-up-wall', seconds: 120 }
					]
				}
			]
		}
	],
	routines: [
		{
			id: 'morning',
			title: 'Morgens',
			when: 'Beim Karteikartenlernen',
			note: 'Jeden Tag gleich, damit du sie bald auswendig kannst. Beide Hände bleiben frei für die Karten.',
			items: [
				{ exercise: 'deep-squat-hold', seconds: 90 },
				{ exercise: 'kneeling-hip-flexor', seconds: 75 },
				{ exercise: 'hip-9090', seconds: 90 },
				{ exercise: 'seiza', seconds: 90 },
				{ exercise: 'calf-wall', seconds: 60 }
			]
		},
		{
			id: 'between',
			title: 'Zwischendurch',
			when: 'Im Zimmer, ohne Geräte, ca. 15 Minuten',
			note: 'Erst Ellbogen, Handgelenk und Finger, dann der ganze Körper. Jede Woche ein bisschen tiefer oder länger halten, so erarbeitest du dir die Beweglichkeit.',
			items: [
				{ exercise: 'wrist-prep', seconds: 60 },
				{ exercise: 'finger-glides', seconds: 60 },
				{ exercise: 'wrist-iso', seconds: 45, note: 'Ohne Gewicht: mit der anderen Hand dagegen drücken' },
				{ exercise: 'forearm-flexor-stretch', seconds: 45 },
				{ exercise: 'elbow-ext-door', seconds: 45 },
				{ exercise: 'wrist-rocks', reps: '10' },
				{ exercise: 'worlds-greatest', reps: '5' },
				{ exercise: 'deep-squat-hold', seconds: 60 },
				{ exercise: 'couch-stretch', seconds: 60 },
				{ exercise: 'pails-hip', seconds: 60 },
				{ exercise: 'open-book', reps: '6' }
			]
		},
		{
			id: 'evening',
			title: 'Abends',
			when: 'Vor dem Schlafen',
			note: 'Schwerpunkt Ellbogen und Handgelenk. Ziehen ist gut, Stechen heißt lockerer.',
			items: [
				{ exercise: 'wrist-prep', seconds: 60 },
				{ exercise: 'forearm-flexor-stretch', seconds: 45, note: 'Empfindliche Seite gern zweimal' },
				{ exercise: 'wrist-iso', seconds: 45, note: 'Halbe Kraft, ruhig atmen' },
				{ exercise: 'elbow-ext-door', seconds: 45 },
				{ exercise: 'open-book', reps: '6' },
				{ exercise: 'couch-stretch', seconds: 60 },
				{ exercise: 'deep-squat-hold', seconds: 60 },
				{ exercise: 'legs-up-wall', seconds: 120 }
			]
		}
	],
	away: {
		id: 'U',
		title: 'Unterwegs',
		subtitle: 'Ohne Geräte, etwa 25 Minuten. Dehnen machst du separat.',
		minutes: 25,
		blocks: [
			{
				kind: 'warmup',
				title: 'Aufwärmen',
				rounds: 1,
				items: [
					{ exercise: 'jumping-jacks', seconds: 60 },
					{ exercise: 'wrist-prep', seconds: 60 },
					{ exercise: 'squat-bw', reps: '10' },
					{ exercise: 'scap-pushup', reps: '10' }
				]
			},
			{
				kind: 'backyard',
				title: 'Backyard',
				rounds: 4,
				round_s: 300,
				note: 'Eine Runde mehr und mehr Pensum als beim ersten Mal.',
				items: [
					{ exercise: 'squat-jump', reps: '10' },
					{ exercise: 'knee-pushup', reps: '12' },
					{ exercise: 'reverse-lunge', reps: '8' },
					{ exercise: 'glute-bridge', reps: '20' },
					{ exercise: 'dead-bug', reps: '8' }
				]
			}
		]
	}
};
