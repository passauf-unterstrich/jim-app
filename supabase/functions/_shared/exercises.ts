// Jim's exercise library. Plain data, shared by the app and the chat connector.
// Every exercise uses the same five body points (see BODY in schema.ts) so the
// gym view can show one line instead of a paragraph.
import type { z } from 'zod';
import type { Exercise } from './schema.ts';

type In = z.input<typeof Exercise>;

export const EXERCISES: In[] = [
	// ================================================================ warm-up
	{
		id: 'row-easy',
		photo: true,
		name: 'Rudern locker',
		kind: 'time',
		equipment: 'Rudergerät',
		short: 'Puls hoch, ganzer Körper warm. Locker, du sollst dabei noch reden können.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'locker', hands: 'locker', breath: 'frei' },
		focus: ['Beine, dann Rücken, dann Arme. Zurück umgekehrt.', 'Griff locker, Handgelenke gerade.'],
		steps: [
			'Füße festschnallen, Riemen über den breitesten Teil des Fußes.',
			'Griff locker mit geraden Handgelenken, Arme lang.',
			'Mit den Beinen abdrücken, dann Oberkörper leicht nach hinten, zuletzt den Griff zum Unterbauch ziehen.',
			'Zurück in umgekehrter Reihenfolge: Arme, Oberkörper, Knie.',
			'Tempo ruhig, etwa 20 Züge pro Minute.'
		],
		feel: 'Beine, Rücken, Puls.',
		mistakes: [
			{ wrong: 'Zuerst mit den Armen ziehen.', fix: 'Arme bleiben lang, bis die Beine fast gestreckt sind.' },
			{ wrong: 'Griff fest umklammern.', fix: 'Finger wie Haken, das schont Ellbogen und Finger.' }
		],
		home: 'jumping-jacks'
	},
	{
		id: 'row-sprint',
		photo: true,
		name: 'Rudern zügig',
		kind: 'reps',
		equipment: 'Rudergerät',
		short: 'Eine kurze Strecke zügig rudern. Bringt in den Runden den Puls nach oben.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'locker', breath: 'kraft' },
		focus: ['Kraft aus den Beinen, Arme ziehen erst am Ende.', 'Griff locker, Handgelenke gerade.'],
		steps: [
			'Füße festschnallen, Display auf Meter stellen.',
			'Kräftig mit den Beinen abdrücken, dann Oberkörper zurück, dann Griff zum Unterbauch.',
			'Zügig, aber sauber, etwa 26 Züge pro Minute.',
			'Bei der Zielstrecke aufhören, Griff ablegen.'
		],
		feel: 'Beine, Rücken, Puls.',
		mistakes: [
			{ wrong: 'Hektisch mit den Armen reißen.', fix: 'Lange kräftige Züge aus den Beinen, ruhige Rückkehr.' }
		],
		home: 'jumping-jacks'
	},
	{
		id: 'bike-easy',
		photo: true,
		name: 'Rad locker',
		kind: 'time',
		equipment: 'Ergometer oder Spinning-Rad',
		short: 'Ruhiger Puls, Gelenke ohne Last. Für Aufwärmen und die lockere Einheit.',
		body: { core: 'aktiv', shoulders: 'locker', hands: 'locker', breath: 'frei' },
		focus: ['So schnell, dass du noch ganze Sätze sprechen kannst.'],
		steps: [
			'Sattel so hoch, dass das Knie unten fast gestreckt ist.',
			'Hände locker auf dem Lenker, Schultern weg von den Ohren.',
			'Gleichmäßig treten, etwa 80 Umdrehungen pro Minute.'
		],
		feel: 'Oberschenkel, Puls leicht erhöht.',
		home: 'march-in-place'
	},
	{
		id: 'wrist-prep',
		name: 'Handgelenke aufwärmen',
		kind: 'time',
		short: 'Kreisen, Fäuste, Finger spreizen, Unterarme drehen. Bevor irgendetwas Last bekommt.',
		body: { shoulders: 'locker', hands: 'locker', breath: 'frei' },
		focus: ['Langsam und groß, nie in einen stechenden Schmerz.', 'Die empfindlichere Seite etwas länger.'],
		steps: [
			'Arme nach vorn, Ellbogen locker gestreckt.',
			'20 s große, langsame Kreise mit beiden Handgelenken, beide Richtungen.',
			'20 s Faust ballen und Finger weit spreizen im Wechsel.',
			'20 s Ellbogen am Körper, Unterarme drehen: Handfläche hoch, Handfläche runter.',
			'Rest der Zeit: Handflächen aneinander vor der Brust, langsam nach unten schieben.'
		],
		feel: 'Unterarme innen und außen, bis zum Ellbogen.',
		stop: 'Stechender Schmerz im Handgelenk oder in einem Finger.'
	},
	{
		id: 'arm-circles',
		photo: true,
		name: 'Schulterkreisen',
		kind: 'reps',
		short: 'Große Armkreise vorwärts und rückwärts. Die Schultern werden warm und frei.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'locker', hands: 'locker', breath: 'frei' },
		focus: ['Groß und langsam, der Bauch bleibt aktiv, kein Hohlkreuz.'],
		steps: [
			'Aufrecht hinstellen, Füße hüftbreit.',
			'Beide Arme gestreckt in großen Kreisen nach vorn.',
			'Dann genauso viele nach hinten.',
			'Die Kreise werden mit jeder Wiederholung etwas größer.'
		],
		feel: 'Schultern rundherum.'
	},
	{
		id: 'worlds-greatest',
		photo: true,
		name: 'Weltgrößte Dehnung',
		kind: 'reps',
		short:
			'Ausfallschritt, Ellbogen zum Fuß, Arm zur Decke. Hüfte, Brustwirbelsäule und Leiste in einer Bewegung.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'lang' },
		focus: ['Hinteres Knie gestreckt, Gesäß fest.', 'Beim Aufdrehen der Hand mit dem Blick folgen.'],
		steps: [
			'Großer Ausfallschritt nach vorn, linke Hand neben den vorderen Fuß auf den Boden.',
			'Rechten Ellbogen innen am vorderen Fuß Richtung Boden sinken lassen, 2 s.',
			'Rechten Arm weit zur Decke aufdrehen, Blick folgt der Hand, 2 s.',
			'Zurück, Seite wechseln. Eine Wiederholung = beide Seiten.'
		],
		feel: 'Hüftbeuger hinten, Leiste vorne, Brustwirbelsäule.',
		mistakes: [
			{
				wrong: 'Hinteres Knie sackt ab.',
				fix: 'Hinteres Bein aktiv lang machen, Ferse nach hinten schieben.'
			}
		],
		stress: ['wrist_ext']
	},
	{
		id: 'cat-cow',
		photo: true,
		name: 'Katze und Kuh',
		kind: 'reps',
		short:
			'Im Vierfüßlerstand den Rücken rund machen und durchhängen lassen. Die Wirbelsäule wird beweglich.',
		body: { core: 'locker', shoulders: 'weit', hands: 'gerade', breath: 'lang' },
		focus: [
			'Bewegung Wirbel für Wirbel, vom Becken bis zum Kopf.',
			'Hände auf Fäusten, wenn das Handgelenk meckert.'
		],
		steps: [
			'Vierfüßlerstand, Hände unter den Schultern, Knie unter der Hüfte.',
			'Ausatmen: Rücken rund machen, Kinn zur Brust, Becken einrollen.',
			'Einatmen: Bauch Richtung Boden sinken lassen, Brust nach vorn, Blick nach vorn.',
			'Langsam im Atemrhythmus wechseln.'
		],
		feel: 'Ganzer Rücken.',
		stress: ['wrist_ext']
	},
	{
		id: 'glute-bridge',
		photo: true,
		name: 'Beckenheben',
		kind: 'reps',
		short: 'In Rückenlage das Becken heben. Weckt das Gesäß, dehnt die Hüftbeuger.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'locker', breath: 'kraft' },
		focus: ['Oben das Gesäß fest zusammendrücken, nicht ins Hohlkreuz.', 'Durch die Fersen drücken.'],
		steps: [
			'Rückenlage, Füße hüftbreit aufgestellt, Fersen etwa eine Handbreit vor dem Gesäß.',
			'Rippen nach unten, unterer Rücken flach.',
			'Durch die Fersen drücken und das Becken heben, bis Knie, Hüfte und Schultern eine Linie bilden.',
			'Oben 2 s das Gesäß anspannen, langsam ablegen.'
		],
		feel: 'Gesäß, nicht der untere Rücken.',
		mistakes: [
			{
				wrong: 'Unterer Rücken überstreckt.',
				fix: 'Rippen runter, nur so hoch, wie das Gesäß die Arbeit macht.'
			}
		]
	},
	{
		id: 'scap-pushup',
		name: 'Schulterblatt-Liegestütz',
		kind: 'reps',
		short:
			'In der Liegestützposition nur die Schulterblätter bewegen. Aktiviert die Muskeln, die die Schulter stabil halten.',
		body: { core: 'aktiv', shoulders: 'weit', hands: 'gerade', breath: 'frei' },
		focus: ['Arme bleiben gestreckt, nur die Schulterblätter wandern.'],
		steps: [
			'Liegestützposition auf den Knien, Hände auf Griffen oder Fäusten.',
			'Arme gestreckt lassen, Brust zwischen die Schultern sinken lassen, Schulterblätter kommen zusammen.',
			'Dann den Boden wegdrücken, bis der obere Rücken rund ist: Schulterblätter weit.',
			'Langsam hin und her.'
		],
		feel: 'Unter den Achseln, zwischen den Schulterblättern.',
		stress: ['wrist_ext']
	},
	{
		id: 'ankle-rocks',
		name: 'Knie zur Wand',
		kind: 'reps',
		per_side: true,
		short:
			'Im Halbkniestand das Knie über die Zehen schieben. Macht das Sprunggelenk frei für tiefe Kniebeugen.',
		body: { feet: 'verwurzelt', core: 'aktiv', breath: 'frei' },
		focus: ['Ferse bleibt am Boden.', 'Knie zeigt über den mittleren Zeh.'],
		steps: [
			'Halbkniestand vor einer Wand, vorderer Fuß eine Handbreit vor der Wand.',
			'Das vordere Knie langsam Richtung Wand schieben, die Ferse bleibt unten.',
			'2 s halten, zurück.',
			'Wird es leicht, den Fuß etwas weiter weg stellen.'
		],
		feel: 'Wade und vorne im Sprunggelenk.'
	},
	{
		id: 'jumping-jacks',
		name: 'Hampelmann',
		kind: 'time',
		short: 'Puls hoch ohne Geräte.',
		body: { feet: 'federnd', core: 'aktiv', shoulders: 'locker', breath: 'frei' },
		focus: ['Leise landen, auf den Fußballen.'],
		steps: [
			'Füße zusammen, Arme unten.',
			'Springend Beine grätschen und Arme über den Kopf.',
			'Zurück und weiter im lockeren Rhythmus.'
		],
		stress: ['impact']
	},
	{
		id: 'march-in-place',
		name: 'Laufen auf der Stelle',
		kind: 'time',
		short: 'Lockerer Puls zuhause, ohne Sprünge.',
		body: { feet: 'federnd', core: 'aktiv', shoulders: 'locker', breath: 'frei' },
		focus: ['Knie bis Hüfthöhe, Arme schwingen mit.'],
		steps: [
			'Aufrecht stehen.',
			'Abwechselnd die Knie anheben, Arme gegengleich mitschwingen.',
			'Tempo so, dass du warm wirst.'
		]
	},

	// ================================================================ push
	{
		id: 'knee-pushup',
		name: 'Liegestütz auf den Knien',
		kind: 'reps',
		equipment: 'Kurzhanteln oder Liegestützgriffe',
		short:
			'Der Einstieg in den Liegestütz. Saubere Linie von Knie bis Kopf, volle Bewegung. Wird mit der Zeit zum vollen Liegestütz.',
		body: { core: 'aktiv', shoulders: 'gesetzt', hands: 'gerade', breath: 'kraft' },
		focus: [
			'Knie, Hüfte und Kopf bleiben eine gerade Linie.',
			'Ellbogen etwa 45° vom Körper, nicht zur Seite.',
			'Unten die Brust fast am Boden, oben Schulterblätter weit.'
		],
		steps: [
			'Zwei Kurzhanteln oder Griffe schulterbreit auf den Boden, Handflächen zueinander. Das hält das Handgelenk gerade.',
			'Auf die Knie, Füße angehoben, Hüfte nach vorn, bis Knie, Hüfte und Schultern eine Linie bilden.',
			'Gesäß leicht anspannen, Rippen nach unten.',
			'In 2 s absenken, bis die Brust knapp über den Griffen ist, Ellbogen schräg nach hinten.',
			'Kraftvoll hochdrücken und oben den Boden noch etwas wegschieben.'
		],
		feel: 'Brust, vordere Schulter, Trizeps.',
		mistakes: [
			{ wrong: 'Hüfte knickt ein, Po steht hoch.', fix: 'Gesäß fest und Becken leicht nach vorn schieben.' },
			{ wrong: 'Nur halbe Bewegung.', fix: 'Lieber 6 tiefe als 12 halbe. Die Tiefe baut die Brust.' },
			{ wrong: 'Kopf hängt nach vorn.', fix: 'Blick auf den Boden etwas vor die Hände, Nacken lang.' }
		],
		stop: 'Stechen im Handgelenk oder Ellbogen. Dann Hände erhöht auf die Bank.',
		stress: ['wrist_ext', 'elbow'],
		easier: 'incline-pushup',
		harder: 'pushup'
	},
	{
		id: 'incline-pushup',
		photo: true,
		name: 'Liegestütz erhöht',
		kind: 'reps',
		equipment: 'Bank oder Multipresse-Stange',
		short: 'Hände erhöht auf Bank oder Stange. Je höher, desto leichter. Ideal für die Backyard-Runden.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'gerade', breath: 'kraft' },
		focus: ['Körper ein Brett von Ferse bis Kopf.', 'Brust zur Kante, nicht das Kinn.'],
		steps: [
			'Hände schulterbreit auf die Bankkante oder eine Stange in der Multipresse.',
			'Füße nach hinten, bis der Körper eine gerade Linie ist.',
			'Gesäß und Bauch fest, absenken, bis die Brust die Kante fast berührt.',
			'Hochdrücken, oben Schulterblätter weit.'
		],
		feel: 'Brust, Trizeps.',
		mistakes: [{ wrong: 'Hüfte hängt durch.', fix: 'Gesäß anspannen, als würdest du eine Münze halten.' }],
		stop: 'Stechen im Handgelenk: Stange statt Bank, dann bleibt die Hand gerade.',
		stress: ['wrist_ext'],
		harder: 'knee-pushup',
		home: 'knee-pushup'
	},
	{
		id: 'pushup',
		photo: true,
		name: 'Liegestütz',
		kind: 'reps',
		equipment: 'Kurzhanteln oder Liegestützgriffe',
		short: 'Der volle Liegestütz auf Griffen. Ziel für die Backyard-Runden.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'gerade', breath: 'kraft' },
		focus: ['Brett von Ferse bis Kopf.', 'Ellbogen 45°, Brust bis knapp über die Griffe.'],
		steps: [
			'Griffe schulterbreit, Handflächen zueinander.',
			'Füße hüftbreit hinten, Gesäß und Bauch fest.',
			'In 2 s absenken, Ellbogen schräg nach hinten.',
			'Hochdrücken, oben Schulterblätter weit.'
		],
		feel: 'Brust, Schulter vorn, Trizeps, Bauch.',
		stress: ['wrist_ext', 'elbow'],
		easier: 'knee-pushup'
	},
	{
		id: 'db-bench',
		photo: true,
		name: 'Kurzhantel-Bankdrücken',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhanteln, Flachbank',
		short: 'Die Kraftübung für die Brust. Neutraler Griff schont Handgelenk und Ellbogen.',
		body: { feet: 'verwurzelt', core: 'fest', shoulders: 'gesetzt', hands: 'gerade', breath: 'halten' },
		focus: [
			'Schulterblätter zusammen und unten, die ganze Zeit.',
			'Handflächen zueinander, Knöchel zur Decke.',
			'2 s runter, kraftvoll hoch.'
		],
		steps: [
			'Mit den Hanteln auf den Oberschenkeln auf die Bank setzen, zurücklegen, Hanteln mit den Knien hochbringen.',
			'Schulterblätter zusammen und nach unten ziehen, kleine Brücke im oberen Rücken, Gesäß bleibt auf der Bank.',
			'Hanteln über der Brust, Handflächen zueinander.',
			'In 2 s absenken, bis die Hanteln neben der Brust sind, Ellbogen 45° vom Körper.',
			'Kraftvoll hochdrücken, oben nicht zusammenschlagen.'
		],
		feel: 'Brust, vordere Schulter, Trizeps. Nicht im Ellbogengelenk.',
		mistakes: [
			{ wrong: 'Schultern rollen oben nach vorn.', fix: 'Schulterblätter bleiben auch oben gesetzt.' },
			{ wrong: 'Handgelenk knickt nach hinten.', fix: 'Hantel über dem Unterarm, Knöchel zur Decke.' }
		],
		stop: 'Ziehen oder Stechen am Ellbogen innen.',
		stress: ['elbow'],
		easier: 'knee-pushup',
		home: 'knee-pushup'
	},
	{
		id: 'db-incline-press',
		photo: true,
		name: 'Schrägbankdrücken',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhanteln, Schrägbank 30°',
		short: 'Obere Brust und Schulter. Flache Schräge, neutraler Griff.',
		body: { feet: 'verwurzelt', core: 'fest', shoulders: 'gesetzt', hands: 'gerade', breath: 'halten' },
		focus: ['Bank auf etwa 30°, nicht steiler.', 'Schulterblätter gesetzt, Hanteln zur oberen Brust.'],
		steps: [
			'Schrägbank auf 30° stellen, Hanteln mit den Knien hochbringen.',
			'Schulterblätter zusammen und unten, Füße fest.',
			'Absenken bis neben die obere Brust, Ellbogen 45°.',
			'Hochdrücken, oben leicht zueinander führen.'
		],
		feel: 'Obere Brust, vordere Schulter.',
		stress: ['elbow'],
		home: 'knee-pushup'
	},
	{
		id: 'landmine-press',
		name: 'Landmine-Drücken',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel in Ecke oder Landmine-Halter',
		short: 'Schräg nach oben drücken. Schulterfreundlicher als Überkopfdrücken.',
		body: { feet: 'verwurzelt', core: 'fest', shoulders: 'gesetzt', hands: 'gerade', breath: 'kraft' },
		focus: ['Rippen unten, kein Hohlkreuz.', 'Am Ende Schulterblatt weit nach vorn schieben.'],
		steps: [
			'Langhantelende in der Hand, auf Schulterhöhe, Halbkniestand oder schulterbreiter Stand.',
			'Bauch fest, Gesäß fest.',
			'Schräg nach vorn oben drücken, bis der Arm gestreckt ist.',
			'Kontrolliert zurück zur Schulter.'
		],
		feel: 'Schulter vorn, obere Brust, Trizeps.',
		stress: ['overhead'],
		home: 'pike-pushup'
	},
	{
		id: 'pike-pushup',
		name: 'Pike-Liegestütz',
		kind: 'reps',
		short: 'Hüfte hoch, Kopf Richtung Boden. Schulterkraft ohne Geräte.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'hoch', hands: 'gerade', breath: 'kraft' },
		focus: ['Hüfte hoch wie ein umgedrehtes V.', 'Kopf vor die Hände, nicht zwischen.'],
		steps: [
			'Liegestützposition, Füße Richtung Hände laufen, Hüfte hoch.',
			'Ellbogen beugen, Kopf vor die Hände senken.',
			'Zurückdrücken.'
		],
		stress: ['wrist_ext', 'overhead']
	},
	{
		id: 'cable-fly',
		photo: true,
		name: 'Kabel-Fliegende',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, zwei Griffe',
		short: 'Brust in der Dehnung. Leichtes Gewicht, große Bewegung.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'gerade', breath: 'kraft' },
		focus: [
			'Ellbogen leicht gebeugt und fest, die Bewegung kommt aus der Schulter.',
			'Hinten dehnen, vorne drücken.'
		],
		steps: [
			'Kabel auf Schulterhöhe, Griffe fassen, ein Schritt nach vorn.',
			'Arme seitlich, Ellbogen leicht gebeugt.',
			'Hände in einem Bogen vor der Brust zusammenführen.',
			'Langsam zurück, bis es in der Brust zieht.'
		],
		feel: 'Brust, besonders in der Dehnung.',
		stress: ['elbow']
	},

	// ================================================================ pull
	{
		id: 'assisted-pullup',
		name: 'Klimmzug an der Maschine',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Klimmzugmaschine mit Unterstützung',
		short: 'Klimmzug mit Gegengewicht. Mehr Gewicht heißt mehr Hilfe. Ziel: Woche für Woche weniger.',
		body: { core: 'aktiv', shoulders: 'gesetzt', hands: 'haken', breath: 'kraft' },
		focus: [
			'Zuerst die Schultern runterziehen, dann die Ellbogen zur Hüfte.',
			'Neutraler Griff, Handflächen zueinander.',
			'Unten ganz lang werden, ohne die Schultern loszulassen.'
		],
		steps: [
			'Gegengewicht einstellen: so viel, dass 10 saubere Wiederholungen gehen.',
			'Am neutralen Griff festhalten, Knie auf das Polster.',
			'Unten: Arme lang, Schultern aber nicht hängen lassen.',
			'Schultern nach unten ziehen, dann Ellbogen Richtung Hüfte, bis das Kinn über den Griffen ist.',
			'In 2 s kontrolliert ablassen.'
		],
		feel: 'Breiter Rücken unter den Achseln, Bizeps.',
		mistakes: [
			{ wrong: 'Schultern ziehen zu den Ohren.', fix: 'Erst Schultern weg von den Ohren, dann ziehen.' },
			{ wrong: 'Unten fallen lassen.', fix: 'Langsam ablassen, das baut die meiste Kraft.' }
		],
		stop: 'Ziehen am Ellbogen innen oder in den Fingern.',
		stress: ['grip', 'elbow'],
		harder: 'pullup-negative',
		home: 'towel-row'
	},
	{
		id: 'pullup-negative',
		name: 'Negativ-Klimmzug',
		kind: 'reps',
		equipment: 'Klimmzugstange, Box',
		short: 'Von oben langsam ablassen. Brücke zum freien Klimmzug.',
		body: { core: 'aktiv', shoulders: 'gesetzt', hands: 'haken', breath: 'frei' },
		focus: ['5 s ablassen, gleichmäßig.'],
		steps: [
			'Mit Box in die obere Position springen, Kinn über der Stange.',
			'In 5 s gleichmäßig ablassen.',
			'Absteigen, neu ansetzen.'
		],
		stress: ['grip', 'elbow']
	},
	{
		id: 'lat-pulldown',
		photo: true,
		name: 'Latzug',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Latzug, neutraler Griff',
		short: 'Wie ein Klimmzug im Sitzen. Gut zu dosieren.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'haken', breath: 'kraft' },
		focus: [
			'Schultern runter, dann Ellbogen zur Hüfte.',
			'Griff zur oberen Brust, Oberkörper nur leicht zurück.'
		],
		steps: [
			'Oberschenkel unter das Polster, neutralen Griff fassen.',
			'Schultern nach unten ziehen.',
			'Griff zur oberen Brust ziehen, Ellbogen zur Hüfte.',
			'Langsam zurück, oben ganz lang werden.'
		],
		feel: 'Breiter Rücken.',
		stress: ['grip'],
		home: 'towel-row'
	},
	{
		id: 'chest-supported-row',
		photo: true,
		name: 'Brustgestütztes Rudern',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhanteln, Schrägbank',
		short: 'Brust auf der Schrägbank, Hanteln zur Hüfte rudern. Starker Rücken, der untere Rücken hat Pause.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'haken', breath: 'kraft' },
		focus: [
			'Zuerst Schulterblätter zusammen, dann Ellbogen nach hinten oben.',
			'Oben 1 s fest zusammendrücken.'
		],
		steps: [
			'Schrägbank auf 30–45°, bäuchlings drauf, Brust an der oberen Kante.',
			'Hanteln hängen gerade nach unten, Handflächen zueinander.',
			'Schulterblätter zusammenziehen, dann Ellbogen Richtung Hüfte.',
			'Oben 1 s halten, langsam ablassen.'
		],
		feel: 'Zwischen den Schulterblättern, breiter Rücken.',
		mistakes: [{ wrong: 'Schultern zu den Ohren.', fix: 'Ellbogen Richtung Hosentasche führen.' }],
		stress: ['grip'],
		home: 'towel-row'
	},
	{
		id: 'cable-row',
		photo: true,
		name: 'Rudern am Kabel',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Kabelzug oder Rudermaschine, neutraler Griff',
		short: 'Sitzend rudern. Aufrecht bleiben, der Rücken arbeitet.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'haken', breath: 'kraft' },
		focus: ['Oberkörper bleibt still, nur die Arme und Schulterblätter bewegen sich.'],
		steps: [
			'Aufrecht sitzen, Füße gegen die Platte, Knie leicht gebeugt.',
			'Griff zum Bauchnabel ziehen, Schulterblätter zusammen.',
			'Langsam zurück, Schulterblätter vorne auseinander gleiten lassen.'
		],
		feel: 'Mittlerer Rücken.',
		stress: ['grip'],
		home: 'towel-row'
	},
	{
		id: 'face-pull',
		photo: true,
		name: 'Face Pull',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, Seil',
		short: 'Seil zum Gesicht, Ellbogen hoch. Für gesunde Schultern und aufrechte Haltung.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'locker', breath: 'kraft' },
		focus: ['Hände auseinanderziehen, am Ende neben den Ohren.', 'Leichtes Gewicht, 1 s halten.'],
		steps: [
			'Kabel auf Stirnhöhe, Seil greifen, Daumen zeigen nach hinten.',
			'Einen Schritt zurück, Arme gestreckt.',
			'Seil Richtung Augen ziehen und die Hände dabei auseinanderziehen.',
			'Am Ende Ellbogen auf Schulterhöhe, Hände neben den Ohren. 1 s halten.'
		],
		feel: 'Hintere Schulter, zwischen den Schulterblättern.',
		mistakes: [
			{ wrong: 'Mit dem Oberkörper nach hinten lehnen.', fix: 'Weniger Gewicht, Oberkörper bleibt still.' }
		],
		home: 'band-pull-apart'
	},
	{
		id: 'towel-row',
		name: 'Rudern am Tisch',
		kind: 'reps',
		short: 'Unter einem stabilen Tisch liegend hochziehen. Rücken ohne Geräte.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'haken', breath: 'kraft' },
		focus: ['Körper gerade wie ein Brett, Brust zur Tischkante.'],
		steps: [
			'Unter einen sehr stabilen Tisch legen, Kante greifen.',
			'Fersen am Boden, Körper gerade.',
			'Brust zur Kante ziehen, Schulterblätter zusammen.',
			'Langsam ablassen.'
		],
		stress: ['grip']
	},
	{
		id: 'band-pull-apart',
		photo: true,
		name: 'Band auseinanderziehen',
		kind: 'reps',
		equipment: 'Widerstandsband',
		short: 'Band vor der Brust auseinanderziehen. Hintere Schulter, überall machbar.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'locker', breath: 'kraft' },
		focus: ['Arme gestreckt, Band bis zur Brust.'],
		steps: [
			'Band schulterbreit vor der Brust, Arme gestreckt.',
			'Auseinanderziehen, bis das Band die Brust berührt.',
			'Langsam zurück.'
		]
	},

	// ================================================================ arms
	{
		id: 'hammer-curl',
		photo: true,
		name: 'Hammer-Curl',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln',
		short: 'Bizeps-Curl mit Daumen nach oben. Der neutrale Griff schont Ellbogen und Handgelenk.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'gerade', breath: 'kraft' },
		focus: [
			'Ellbogen bleiben am Körper, nur der Unterarm bewegt sich.',
			'Runter in 3 s, unten ganz strecken.'
		],
		steps: [
			'Aufrecht stehen, Hanteln seitlich, Daumen zeigen nach vorn.',
			'Ellbogen an die Seiten, Schultern gesetzt.',
			'Hanteln hochbeugen, bis die Daumen fast die Schultern berühren.',
			'In 3 s absenken, bis der Arm gestreckt ist.'
		],
		feel: 'Bizeps und Unterarm außen. Nicht im Ellbogengelenk.',
		mistakes: [
			{ wrong: 'Mit dem Oberkörper Schwung holen.', fix: 'Leichter nehmen, Bauch aktiv, Oberkörper still.' },
			{ wrong: 'Ellbogen wandern nach vorn.', fix: 'Ellbogen bleiben neben den Rippen.' }
		],
		stop: 'Ziehen oder Stechen innen am Ellbogen.',
		stress: ['elbow', 'grip'],
		home: 'band-curl'
	},
	{
		id: 'band-curl',
		name: 'Curl mit Band',
		kind: 'reps',
		equipment: 'Widerstandsband',
		short: 'Bizeps-Curl mit dem Band unter den Füßen. Sanft für die Sehnen.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'gerade', breath: 'kraft' },
		focus: ['Ellbogen am Körper, langsam zurück.'],
		steps: [
			'Auf das Band stellen, Enden greifen, Daumen nach vorn.',
			'Hochbeugen, Ellbogen bleiben am Körper.',
			'Langsam ablassen.'
		],
		stress: ['elbow']
	},
	{
		id: 'rope-pushdown',
		photo: true,
		name: 'Trizepsdrücken am Seil',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, Seil',
		short: 'Seil nach unten drücken und auseinanderziehen. Trizeps ohne Druck auf die Handgelenke.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'gerade', breath: 'kraft' },
		focus: ['Ellbogen kleben an den Seiten.', 'Unten die Hände auseinanderziehen.'],
		steps: [
			'Kabel oben, Seil greifen, Daumen oben.',
			'Ellbogen an die Seiten, Oberkörper leicht nach vorn.',
			'Seil nach unten drücken, unten die Enden auseinanderziehen.',
			'Langsam zurück bis Unterarme waagerecht.'
		],
		feel: 'Hinten am Oberarm.',
		mistakes: [{ wrong: 'Schultern drücken mit.', fix: 'Leichter, nur der Unterarm bewegt sich.' }],
		stop: 'Schmerz hinten am Ellbogen.',
		stress: ['elbow'],
		home: 'knee-pushup'
	},

	// ================================================================ legs & hips
	{
		id: 'goblet-squat',
		photo: true,
		name: 'Goblet-Kniebeuge',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhantel oder Kettlebell',
		short: 'Gewicht vor der Brust, aufrecht tief sitzen. Beine und Rumpf, schonend für die Gelenke.',
		body: { feet: 'verwurzelt', core: 'fest', shoulders: 'gesetzt', hands: 'locker', breath: 'halten' },
		focus: [
			'Knie zeigen in Richtung Zehen, nach außen drücken.',
			'Fersen bleiben am Boden.',
			'Brust bleibt oben, Ellbogen innen an den Knien.'
		],
		steps: [
			'Hantel senkrecht vor der Brust, Hände unter dem oberen Kopf.',
			'Füße schulterbreit, Zehen leicht nach außen.',
			'Einatmen, Bauch fest, Hüfte nach hinten unten, Knie nach außen.',
			'So tief, bis die Ellbogen innen die Knie berühren.',
			'Über die ganze Fußsohle hochdrücken, oben Gesäß anspannen.'
		],
		feel: 'Oberschenkel vorn, Gesäß, Bauch.',
		mistakes: [
			{ wrong: 'Knie fallen nach innen.', fix: 'Mit den Ellbogen die Knie nach außen schieben.' },
			{ wrong: 'Fersen heben ab.', fix: 'Füße etwas breiter oder kleine Scheiben unter die Fersen.' }
		],
		stress: [],
		easier: 'box-squat',
		home: 'box-squat'
	},
	{
		id: 'box-squat',
		name: 'Kniebeuge auf die Box',
		kind: 'reps',
		equipment: 'Box oder Bank',
		short: 'Kniebeuge, bis der Po die Box antippt. Lernt Tiefe und Technik, perfekt für Runden.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'kraft' },
		focus: ['Po nur antippen, nicht absetzen.', 'Arme nach vorn als Gegengewicht.'],
		steps: [
			'Mit dem Rücken vor eine Box oder Bank stellen, Füße schulterbreit.',
			'Arme nach vorn strecken, Hüfte nach hinten unten.',
			'Box mit dem Po antippen.',
			'Durch die ganze Fußsohle hochdrücken.'
		],
		feel: 'Oberschenkel, Gesäß.',
		harder: 'goblet-squat'
	},
	{
		id: 'db-rdl',
		photo: true,
		name: 'Rumänisches Kreuzheben',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhanteln',
		short: 'Hüfte nach hinten schieben, Rücken gerade. Beinrückseite und Gesäß, dehnt dabei gleich mit.',
		body: { feet: 'verwurzelt', core: 'fest', shoulders: 'gesetzt', hands: 'haken', breath: 'halten' },
		focus: [
			'Po nach hinten zur Wand schieben, Knie nur leicht gebeugt.',
			'Hanteln streifen die Beine.',
			'Rücken bleibt gerade, Blick schräg nach unten.'
		],
		steps: [
			'Aufrecht stehen, Hanteln vor den Oberschenkeln, Füße hüftbreit.',
			'Knie leicht beugen und so lassen.',
			'Hüfte nach hinten schieben, Hanteln dicht an den Beinen nach unten gleiten lassen.',
			'Bis es hinten in den Oberschenkeln deutlich zieht, meist knapp unter dem Knie.',
			'Hüfte nach vorn schieben, oben Gesäß anspannen.'
		],
		feel: 'Hintere Oberschenkel, Gesäß.',
		mistakes: [
			{ wrong: 'Rücken wird rund.', fix: 'Nur so tief, wie der Rücken gerade bleibt.' },
			{ wrong: 'Kniebeuge statt Hüftbeuge.', fix: 'Knie bleiben fast still, nur die Hüfte bewegt sich.' }
		],
		stress: ['grip', 'spine'],
		home: 'sl-rdl'
	},
	{
		id: 'sl-rdl',
		name: 'Einbeiniges Kreuzheben',
		kind: 'reps',
		per_side: true,
		short: 'Auf einem Bein nach vorn kippen. Balance, Gesäß, Beinrückseite.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'frei' },
		focus: ['Becken bleibt gerade, nicht aufdrehen.'],
		steps: [
			'Auf einem Bein stehen, Knie leicht gebeugt.',
			'Oberkörper nach vorn, hinteres Bein lang nach hinten.',
			'Bis waagerecht, zurück.'
		]
	},
	{
		id: 'hip-thrust',
		photo: true,
		name: 'Hip Thrust',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Bank, Langhantel mit Polster oder Maschine',
		short: 'Schultern auf der Bank, Becken hochdrücken. Das stärkste Gesäß-Training.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'locker', breath: 'kraft' },
		focus: ['Kinn zur Brust, Rippen unten.', 'Oben 1 s Gesäß fest, kein Hohlkreuz.'],
		steps: [
			'Schulterblätter an die Bankkante, Gewicht auf der Hüfte, Füße hüftbreit.',
			'Kinn zur Brust, Rippen nach unten.',
			'Durch die Fersen das Becken hochdrücken, bis der Oberkörper waagerecht ist.',
			'Oben halten, langsam ablassen.'
		],
		feel: 'Gesäß.',
		home: 'glute-bridge'
	},
	{
		id: 'reverse-lunge',
		photo: true,
		name: 'Ausfallschritt rückwärts',
		kind: 'reps',
		per_side: true,
		load: true,
		increment: 2,
		equipment: 'Kurzhanteln optional',
		short: 'Schritt nach hinten, tief sinken. Knieschonender als vorwärts, Beine und Balance.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'haken', breath: 'kraft' },
		focus: ['Vorderes Knie über dem Fuß, Oberkörper aufrecht.', 'Hinteres Knie tippt fast den Boden.'],
		steps: [
			'Aufrecht stehen, Hanteln seitlich oder ohne Gewicht.',
			'Großer Schritt nach hinten, beide Knie beugen.',
			'Hinteres Knie knapp über den Boden.',
			'Über die vordere Ferse zurück nach oben.'
		],
		feel: 'Oberschenkel vorn, Gesäß.',
		stress: ['grip']
	},
	{
		id: 'step-up',
		photo: true,
		name: 'Aufsteiger',
		kind: 'reps',
		per_side: true,
		equipment: 'Box oder Bank, knapp Kniehöhe',
		short: 'Auf die Box steigen, nur mit dem oberen Bein drücken. Gut für Runden.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'kraft' },
		focus: ['Das obere Bein macht die Arbeit, unten nicht abspringen.'],
		steps: [
			'Einen Fuß ganz auf die Box.',
			'Über diese Ferse hochdrücken, bis du gerade stehst.',
			'Langsam wieder absteigen.'
		],
		feel: 'Oberschenkel, Gesäß.'
	},
	{
		id: 'kb-deadlift',
		name: 'Kettlebell-Kreuzheben',
		kind: 'reps',
		load: true,
		increment: 4,
		equipment: 'Kettlebell',
		short: 'Kettlebell zwischen den Füßen anheben. Lernt die Hüftbewegung für Swings.',
		body: { feet: 'verwurzelt', core: 'fest', shoulders: 'gesetzt', hands: 'haken', breath: 'halten' },
		focus: ['Po nach hinten, Rücken gerade, dann Boden wegdrücken.'],
		steps: [
			'Kettlebell zwischen den Füßen, Füße etwas breiter als hüftbreit.',
			'Hüfte nach hinten, Knie leicht beugen, Griff fassen.',
			'Schultern runter, Bauch fest.',
			'Aufstehen, oben Gesäß anspannen. Kontrolliert absetzen.'
		],
		feel: 'Gesäß, hintere Oberschenkel.',
		stress: ['grip'],
		harder: 'kb-swing'
	},
	{
		id: 'kb-swing',
		photo: true,
		name: 'Kettlebell-Swing',
		kind: 'reps',
		load: true,
		increment: 4,
		equipment: 'Kettlebell',
		short: 'Explosive Hüftstreckung. Puls hoch, Gesäß und Beinrückseite arbeiten.',
		body: { feet: 'verwurzelt', core: 'fest', shoulders: 'gesetzt', hands: 'locker', breath: 'kraft' },
		focus: [
			'Arme sind nur Seile, die Kraft kommt aus der Hüfte.',
			'Oben Gesäß fest, nicht nach hinten lehnen.'
		],
		steps: [
			'Kettlebell 30 cm vor dir, Füße etwas breiter als hüftbreit.',
			'Hüfte nach hinten, greifen, zwischen den Beinen nach hinten schwingen.',
			'Hüfte explosiv nach vorn, Gesäß anspannen, die Kettlebell schwebt bis Brusthöhe.',
			'Fallen lassen und sofort wieder in die Hüfte laden.'
		],
		feel: 'Gesäß, hintere Oberschenkel, Puls.',
		mistakes: [
			{ wrong: 'Kniebeuge statt Hüftbeuge.', fix: 'Po nach hinten, Knie nur leicht.' },
			{ wrong: 'Mit den Armen hochheben.', fix: 'Arme locker, nur die Hüfte schießt.' }
		],
		stress: ['grip', 'spine'],
		easier: 'kb-deadlift'
	},
	{
		id: 'squat-bw',
		photo: true,
		name: 'Kniebeuge ohne Gewicht',
		kind: 'reps',
		short: 'Tiefe Kniebeuge mit Körpergewicht. Für zuhause und Runden.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'kraft' },
		focus: ['Fersen unten, Knie nach außen, so tief es sauber geht.'],
		steps: [
			'Füße schulterbreit, Arme nach vorn.',
			'Hüfte nach hinten unten, so tief wie sauber möglich.',
			'Hochdrücken.'
		]
	},

	// ================================================================ core
	{
		id: 'dead-bug',
		photo: true,
		name: 'Toter Käfer',
		kind: 'reps',
		per_side: true,
		short: 'Rückenlage, Arm und Gegenbein langsam strecken. Bauchspannung ohne Hohlkreuz.',
		body: { core: 'aktiv', shoulders: 'locker', breath: 'lang' },
		focus: ['Unterer Rücken bleibt am Boden, die ganze Zeit.', 'Beim Strecken lang ausatmen.'],
		steps: [
			'Rückenlage, Arme zur Decke, Knie 90° über der Hüfte.',
			'Unteren Rücken an den Boden drücken.',
			'Rechten Arm nach hinten und linkes Bein nach vorn strecken, während du ausatmest.',
			'Zurück, Seite wechseln.'
		],
		feel: 'Tiefer Bauch.'
	},
	{
		id: 'pallof',
		photo: true,
		name: 'Pallof Press',
		kind: 'reps',
		per_side: true,
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug',
		short: 'Seitlich zum Kabel den Griff vor der Brust ausdrücken. Der Rumpf darf sich nicht drehen.',
		body: { feet: 'verwurzelt', core: 'fest', shoulders: 'gesetzt', hands: 'locker', breath: 'frei' },
		focus: ['Hüfte und Schultern zeigen stur nach vorn.', 'Vorne 2 s halten.'],
		steps: [
			'Kabel auf Brusthöhe, seitlich hinstellen, Griff mit beiden Händen vor der Brust.',
			'Einen Schritt weg, bis Spannung da ist.',
			'Griff gerade nach vorn ausdrücken, 2 s halten.',
			'Zurück zur Brust. Nach allen Wiederholungen Seite wechseln.'
		],
		feel: 'Seitlicher Bauch.'
	},
	{
		id: 'side-plank',
		photo: true,
		name: 'Seitstütz',
		kind: 'time',
		per_side: true,
		short: 'Auf dem Unterarm seitlich halten. Seitlicher Bauch, schont das Handgelenk.',
		body: { feet: 'verwurzelt', core: 'fest', shoulders: 'gesetzt', breath: 'frei' },
		focus: ['Hüfte hoch, Körper eine Linie.'],
		steps: [
			'Seitlich auf den Unterarm, Ellbogen unter der Schulter.',
			'Hüfte heben, bis der Körper gerade ist.',
			'Halten, ruhig atmen.'
		]
	},

	// ================================================================ rehab: elbow & wrist
	{
		id: 'forearm-flexor-stretch',
		name: 'Unterarm-Beuger dehnen',
		kind: 'time',
		per_side: true,
		short: 'Arm gestreckt, Finger sanft zurückziehen. Für verkürzte Unterarme und Ellbogen.',
		body: { shoulders: 'locker', hands: 'locker', breath: 'lang' },
		focus: ['Ellbogen so gerade wie möglich, nicht durchdrücken.', 'Die verkürzte Seite länger.'],
		steps: [
			'Arm nach vorn strecken, Handfläche nach vorn, Finger zeigen nach unten.',
			'Mit der anderen Hand die Finger sanft Richtung Körper ziehen.',
			'Bis es im Unterarm bis zum Ellbogen zieht. Lang ausatmen.'
		],
		feel: 'Unterarm innen bis zum Ellbogen.',
		stop: 'Kribbeln in den Fingern oder stechender Schmerz.'
	},
	{
		id: 'elbow-ext-door',
		name: 'Ellbogen strecken am Türrahmen',
		kind: 'time',
		per_side: true,
		short:
			'Hand an den Rahmen, Körper wegdrehen. Holt die Streckung im Ellbogen zurück und öffnet die Brust.',
		body: { feet: 'verwurzelt', shoulders: 'gesetzt', hands: 'locker', breath: 'lang' },
		focus: ['Daumen zeigt nach oben, Arm gestreckt.', 'Schulter bleibt unten, weg vom Ohr.'],
		steps: [
			'Handfläche auf Schulterhöhe an den Türrahmen oder einen Pfosten, Arm gestreckt.',
			'Langsam den Oberkörper von der Hand wegdrehen.',
			'Bis Brust, Bizeps und Ellbogen-Innenseite ziehen. Lang ausatmen.'
		],
		feel: 'Bizeps, Ellbogen innen, Brust.',
		stop: 'Kribbeln in den Fingern.'
	},
	{
		id: 'wrist-iso',
		name: 'Handgelenk halten',
		kind: 'time',
		per_side: true,
		equipment: 'Kleine Kurzhantel oder volle Wasserflasche',
		short: 'Ein Gewicht ruhig halten, ohne Bewegung. Beruhigt gereizte Sehnen an Ellbogen und Handgelenk.',
		body: { shoulders: 'locker', hands: 'gerade', breath: 'frei' },
		focus: ['Nichts bewegt sich, anstrengend aber schmerzfrei.'],
		steps: [
			'Unterarm auf den Oberschenkel oder Tisch, die Hand hängt über die Kante, Handrücken oben.',
			'Gewicht halten, Handgelenk gerade, 30 s.',
			'Dann Handfläche nach oben drehen und genauso halten.',
			'Ohne Gewicht: mit der anderen Hand gegen die Faust drücken, halbe Kraft.'
		],
		feel: 'Unterarm, außen und innen.',
		stop: 'Schmerz über 3 von 10.'
	},
	{
		id: 'wrist-eccentric',
		photo: true,
		name: 'Handgelenk langsam absenken',
		kind: 'reps',
		per_side: true,
		equipment: 'Kleine Kurzhantel 2–4 kg',
		short: 'Mit Hilfe hochheben, allein langsam absenken. Baut die Sehne wieder auf.',
		body: { shoulders: 'locker', hands: 'gerade', breath: 'frei' },
		focus: ['Runter in 4 s, hoch mit der anderen Hand.'],
		steps: [
			'Unterarm auf dem Oberschenkel, Hand über dem Knie, Handrücken oben.',
			'Mit der anderen Hand die Hantel nach oben bringen.',
			'Allein in 4 s absenken.',
			'Danach mit Handfläche oben wiederholen.'
		],
		feel: 'Unterarm.',
		stop: 'Schmerz über 3 von 10.'
	},

	// ================================================================ mobility & stretching
	{
		id: 'deep-squat-hold',
		name: 'Tiefe Hocke',
		kind: 'time',
		short: 'Tief in die Hocke setzen und dort bleiben. Hüfte, Sprunggelenk und Rücken in einer Position.',
		body: { feet: 'verwurzelt', core: 'locker', shoulders: 'locker', breath: 'lang' },
		focus: ['Fersen unten, notfalls ein Buch drunter.', 'Ellbogen schieben die Knie sanft nach außen.'],
		steps: [
			'Füße etwas breiter als hüftbreit, Zehen leicht nach außen.',
			'So tief wie möglich setzen, Fersen bleiben am Boden.',
			'Zum Halten an einem Türrahmen oder Pfosten festhalten.',
			'Ruhig atmen, mit jedem Ausatmen etwas tiefer sinken.'
		],
		feel: 'Hüfte, Leiste, Waden.'
	},
	{
		id: 'kneeling-hip-flexor',
		photo: true,
		name: 'Kniender Hüftbeuger',
		kind: 'time',
		per_side: true,
		short: 'Im Halbkniestand das Becken nach vorn schieben. Gegen das viele Sitzen.',
		body: { feet: 'verwurzelt', core: 'aktiv', breath: 'lang' },
		focus: [
			'Gesäß der hinteren Seite fest, Becken unter den Körper rollen.',
			'Oberkörper aufrecht, kein Hohlkreuz.'
		],
		steps: [
			'Halbkniestand, hinteres Knie auf einem Kissen.',
			'Gesäß hinten fest anspannen, Steißbein nach unten.',
			'Becken langsam nach vorn schieben, bis es vorne in der Hüfte zieht.'
		],
		feel: 'Vorne in der Hüfte des hinteren Beins.'
	},
	{
		id: 'hip-9090',
		name: '90/90-Sitz',
		kind: 'time',
		per_side: true,
		short: 'Beide Beine im 90°-Winkel am Boden. Innen- und Außendrehung der Hüfte, ideal beim Lernen.',
		body: { core: 'aktiv', shoulders: 'locker', breath: 'lang' },
		focus: ['Aufrecht sitzen, Brust über das vordere Schienbein.', 'Hände frei für die Karten.'],
		steps: [
			'Am Boden sitzen, vorderes Bein 90° vor dir, hinteres Bein 90° seitlich nach hinten.',
			'Aufrecht sitzen, beide Sitzbeinhöcker so gut es geht am Boden.',
			'Leicht nach vorn über das vordere Schienbein lehnen, bis es im Gesäß zieht.'
		],
		feel: 'Gesäß vorne, Hüfte innen hinten.'
	},
	{
		id: 'seiza',
		name: 'Fersensitz',
		kind: 'time',
		short: 'Auf den Fersen sitzen. Dehnt Fußrücken, Schienbein und Oberschenkel vorn.',
		body: { core: 'aktiv', shoulders: 'locker', breath: 'lang' },
		focus: ['Aufrecht sitzen, Kissen zwischen Po und Fersen, wenn es zu stark zieht.'],
		steps: [
			'Knien, Füße flach nach hinten, Fußrücken am Boden.',
			'Gesäß auf die Fersen setzen.',
			'Aufrecht bleiben und atmen.'
		],
		feel: 'Fußrücken, Schienbein, Oberschenkel vorn.'
	},
	{
		id: 'calf-wall',
		photo: true,
		name: 'Wade an der Wand',
		kind: 'time',
		per_side: true,
		short: 'Fußballen an die Wand, Körper nach vorn. Für tiefere Kniebeugen.',
		body: { feet: 'verwurzelt', core: 'aktiv', breath: 'lang' },
		focus: ['Ferse am Boden, Knie gestreckt.'],
		steps: [
			'Fußballen an die Wand, Ferse am Boden.',
			'Knie gestreckt, Hüfte langsam Richtung Wand.',
			'Halten, atmen.'
		],
		feel: 'Wade.'
	},
	{
		id: 'couch-stretch',
		name: 'Couch-Stretch',
		kind: 'time',
		per_side: true,
		short:
			'Schienbein senkrecht an Wand oder Sofa, Becken nach vorn. Die stärkste Dehnung für Hüftbeuger und Oberschenkel vorn.',
		body: { core: 'aktiv', breath: 'lang' },
		focus: ['Gesäß hinten fest, Becken einrollen.', 'Mit jedem Ausatmen aufrechter.'],
		steps: [
			'Mit dem Rücken zu Wand oder Sofa knien, Kissen unter das Knie.',
			'Ein Schienbein senkrecht an die Wand oder Lehne.',
			'Das andere Bein vorne aufstellen, Knie über dem Knöchel.',
			'Gesäß hinten anspannen, Becken einrollen, Oberkörper langsam aufrichten.'
		],
		feel: 'Oberschenkel vorn, Hüftbeuger.',
		mistakes: [{ wrong: 'Hohlkreuz statt Streckung in der Hüfte.', fix: 'Gesäß fester, Rippen nach unten.' }]
	},
	{
		id: 'open-book',
		name: 'Open Book',
		kind: 'reps',
		per_side: true,
		short: 'In Seitlage den Arm wie eine Buchseite aufklappen. Brustwirbelsäule und Brust.',
		body: { core: 'locker', shoulders: 'locker', breath: 'lang' },
		focus: ['Knie bleiben aufeinander, der Blick folgt der Hand.'],
		steps: [
			'Auf die Seite legen, Knie 90° angewinkelt übereinander, Arme gestreckt vor dir.',
			'Oberen Arm in einem Bogen nach hinten aufklappen.',
			'Beim letzten Mal 30 s offen liegen und lang ausatmen.'
		],
		feel: 'Brust, Brustwirbelsäule.'
	},
	{
		id: 'pec-doorway',
		name: 'Brustdehnung am Türrahmen',
		kind: 'time',
		per_side: true,
		short: 'Unterarm an Rahmen oder Pfosten, Körper wegdrehen. Öffnet Brust und vordere Schulter.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'lang' },
		focus: ['Schulter bleibt hinten, nicht nach vorn rutschen.'],
		steps: [
			'Unterarm senkrecht an den Rahmen, Ellbogen auf Schulterhöhe.',
			'Gleiches Bein einen Schritt nach vorn.',
			'Brustkorb langsam vom Arm wegdrehen, bis es in der Brust zieht.'
		],
		feel: 'Brust, vordere Schulter.'
	},
	{
		id: 'sleeper-stretch',
		name: 'Sleeper-Stretch',
		kind: 'time',
		per_side: true,
		short:
			'In Seitlage den Unterarm sanft Richtung Boden drücken. Dehnt die hintere Schulter, wichtig nach Wurfsportarten.',
		body: { core: 'locker', shoulders: 'locker', breath: 'lang' },
		focus: ['Ganz sanft, nur bis zum Ziehen hinten in der Schulter.'],
		steps: [
			'Auf die Seite legen, untere Schulter unter dir, Ellbogen auf Schulterhöhe, 90° gebeugt.',
			'Mit der oberen Hand den Unterarm sanft Richtung Boden drücken.',
			'Halten und lang ausatmen.'
		],
		feel: 'Hintere Schulter.',
		stop: 'Schmerz vorne im Schultergelenk.'
	},
	{
		id: 'jefferson-curl',
		name: 'Jefferson Curl',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Leichte Kurzhantel 4–8 kg, Box',
		short:
			'Wirbel für Wirbel nach unten rollen, mit wenig Gewicht. Dehnt Beinrückseite und Rücken und macht ihn belastbar.',
		body: { feet: 'verwurzelt', core: 'locker', shoulders: 'locker', hands: 'haken', breath: 'lang' },
		focus: ['Sehr langsam, Kinn zuerst, Kopf zuletzt wieder hoch.'],
		steps: [
			'Auf eine Box stellen, Hantel vor den Oberschenkeln, Beine gestreckt.',
			'Kinn zur Brust, dann Wirbel für Wirbel nach unten einrollen.',
			'Unten 2 s hängen lassen.',
			'Von unten nach oben aufrollen, der Kopf kommt zuletzt.'
		],
		feel: 'Hintere Oberschenkel, ganzer Rücken.',
		stop: 'Stechender Schmerz im Rücken.',
		stress: ['spine']
	},
	{
		id: 'cossack-squat',
		name: 'Kosaken-Kniebeuge',
		kind: 'reps',
		per_side: true,
		short: 'Breiter Stand, seitlich tief auf ein Bein sinken. Innenseite Oberschenkel und Hüfte.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'frei' },
		focus: ['Gestrecktes Bein: Zehen zur Decke.', 'Ferse des gebeugten Beins unten.'],
		steps: [
			'Sehr breiter Stand.',
			'Seitlich auf ein Bein sinken, das andere bleibt gestreckt.',
			'So tief, wie die Ferse unten bleibt, zur anderen Seite wechseln.'
		],
		feel: 'Innenseite Oberschenkel, Leiste.'
	},
	{
		id: 'pails-hip',
		name: 'Anspannen und Entspannen: Hüfte',
		kind: 'time',
		per_side: true,
		short:
			'In der 90/90-Dehnung 10 s gegen den Boden drücken, dann tiefer sinken. Holt mehr aus einer Dehnung.',
		body: { core: 'aktiv', shoulders: 'locker', breath: 'lang' },
		focus: ['20 s dehnen, 10 s drücken, entspannen, tiefer.'],
		steps: [
			'90/90-Sitz einnehmen, nach vorn lehnen bis zum Ziehen.',
			'Vorderes Knie 10 s mit etwa halber Kraft in den Boden drücken.',
			'Loslassen, ausatmen und etwas tiefer sinken.',
			'Zweimal wiederholen.'
		],
		feel: 'Gesäß, tiefe Hüfte.'
	},
	{
		id: 'legs-up-wall',
		name: 'Beine an die Wand',
		kind: 'time',
		short: 'Rückenlage, Beine senkrecht an der Wand. Ruhige Atmung zum Runterkommen.',
		body: { core: 'locker', shoulders: 'locker', breath: 'lang' },
		focus: ['4 s ein, 8 s aus.'],
		steps: [
			'Gesäß nah an die Wand, Beine senkrecht hoch.',
			'Arme locker zur Seite.',
			'4 s einatmen, 8 s ausatmen.'
		],
		feel: 'Ruhe.'
	}
];
