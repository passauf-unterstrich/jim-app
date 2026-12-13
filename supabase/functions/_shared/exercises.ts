// Jim's exercise library. Plain data, shared by the app and the chat connector.
// Every exercise uses the same five body points (see BODY in schema.ts) so the
// gym view can show one line instead of a paragraph.
import type { z } from 'zod';
import type { Exercise } from './schema.ts';
import { CATALOG } from './catalog.ts';

type In = z.input<typeof Exercise>;

export const BASE: In[] = [
	// ================================================================ warm-up
	{
		id: 'row-easy',
		photo: true,
		idea: 'Wie ein Ruderer im Boot: Beine stoßen weg, dann ziehen die Arme. Macht den ganzen Körper warm.',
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
		idea: 'Kurzer, kräftiger Ruder-Sprint: Beine drücken das Boot nach vorn. Bringt den Puls in den Runden hoch.',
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
		idea: 'Locker radeln wie zum Bäcker. Puls leicht hoch, Gelenke ohne Last.',
		name: 'Rad locker',
		kind: 'time',
		equipment: 'Ergometer oder Spinning-Rad',
		short: 'Ruhiger Puls, Gelenke ohne Last. Für Aufwärmen und die lockere Einheit.',
		body: { core: 'aktiv', shoulders: 'locker', hands: 'locker', breath: 'frei' },
		focus: ['So schnell, dass du noch ganze Sätze sprechen kannst.'],
		steps: [
			'Sattel so einstellen, dass das Knie unten im Pedal fast gestreckt ist.',
			'Lenker so, dass du aufrecht sitzt und die Hände locker aufliegen.',
			'Niedrigen Widerstand wählen.',
			'Gleichmäßig treten, etwa 80 Umdrehungen pro Minute, so dass du noch ganze Sätze sprechen kannst.'
		],
		feel: 'Oberschenkel, Puls leicht erhöht.',
		mistakes: [
			{ wrong: 'Zu viel Widerstand.', fix: 'Locker treten, das Aufwärmen soll den Puls nur leicht heben.' },
			{ wrong: 'Sattel zu tief, Knie stark gebeugt.', fix: 'Sattel höher, unten fast gestreckt.' }
		],
		home: 'march-in-place'
	},
	{
		id: 'wrist-prep',
		idea: 'Handgelenke ölen wie ein altes Scharnier: kreisen, Fäuste, spreizen. Bevor irgendetwas Gewicht bekommt.',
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
		mistakes: [
			{
				wrong: 'Schnell schütteln.',
				fix: 'Langsam und so weit wie schmerzfrei möglich, dann wird das Gelenk wirklich warm.'
			},
			{ wrong: 'Beim Dehnen in ein Stechen gehen.', fix: 'Nur bis zum ersten Ziehen, dort ruhig atmen.' }
		],
		stop: 'Stechender Schmerz im Handgelenk oder in einem Finger.'
	},
	{
		id: 'arm-circles',
		photo: true,
		idea: 'Wie eine Windmühle mit gestreckten Armen. Die Schultern werden warm und frei.',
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
		feel: 'Schultern rundherum.',
		mistakes: [
			{
				wrong: 'Hohlkreuz, Rippen stehen vor.',
				fix: 'Bauch aktiv, Rippen leicht nach unten, dann bewegt sich nur die Schulter.'
			},
			{ wrong: 'Schultern ziehen zu den Ohren.', fix: 'Schultern schwer lassen, die Arme kreisen locker.' }
		]
	},
	{
		id: 'worlds-greatest',
		photo: true,
		idea: 'Großer Ausfallschritt, dann den Arm zur Decke aufdrehen wie ein Fenster öffnen. Hüfte und Brustwirbelsäule in einer Bewegung.',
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
		idea: 'Im Vierfüßlerstand abwechselnd Katzenbuckel und Hängebauch. Macht die Wirbelsäule beweglich.',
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
		mistakes: [
			{
				wrong: 'Nur der Nacken bewegt sich.',
				fix: 'Bewegung im ganzen Rücken: zuerst Becken, dann Wirbel für Wirbel bis zum Kopf.'
			},
			{ wrong: 'Handgelenk schmerzt.', fix: 'Auf Fäusten oder Unterarmen stützen.' }
		],
		stress: ['wrist_ext']
	},
	{
		id: 'glute-bridge',
		muscles: ['glutes'],
		photo: true,
		idea: 'Auf dem Rücken liegen und das Becken hochdrücken wie eine Brücke. Weckt das Gesäß.',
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
		idea: 'Liegestützposition, Arme gestreckt, nur die Schulterblätter rutschen zusammen und auseinander. Aktiviert die Schulter.',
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
		mistakes: [
			{
				wrong: 'Ellbogen beugen sich.',
				fix: 'Arme bleiben ganz gestreckt, nur die Schulterblätter bewegen sich.'
			},
			{ wrong: 'Hüfte hängt durch.', fix: 'Gesäß leicht anspannen, Körper bleibt eine Linie.' }
		],
		stress: ['wrist_ext']
	},
	{
		id: 'ankle-rocks',
		idea: 'Im Halbkniestand das Knie Richtung Wand schieben, Ferse bleibt unten. Macht das Sprunggelenk frei.',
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
		feel: 'Wade und vorne im Sprunggelenk.',
		mistakes: [
			{ wrong: 'Ferse hebt ab.', fix: 'Ferse bleibt am Boden. Lieber Fuß näher an die Wand.' },
			{ wrong: 'Knie fällt nach innen.', fix: 'Knie zeigt über den mittleren Zeh.' }
		]
	},
	{
		id: 'jumping-jacks',
		idea: 'Der Hampelmann aus der Schule: Beine auf, Arme hoch. Puls hoch ohne Geräte.',
		name: 'Hampelmann',
		kind: 'time',
		short: 'Puls hoch ohne Geräte.',
		body: { feet: 'federnd', core: 'aktiv', shoulders: 'locker', breath: 'frei' },
		focus: ['Leise landen, auf den Fußballen.'],
		steps: [
			'Aufrecht hinstellen, Füße zusammen, Arme seitlich am Körper.',
			'Leicht abspringen, die Beine etwas weiter als schulterbreit grätschen und gleichzeitig die Arme seitlich über den Kopf führen.',
			'Wieder abspringen, Beine zusammen, Arme zurück an den Körper.',
			'Locker und rhythmisch weiter, leise auf den Fußballen landen.'
		],
		feel: 'Puls, Waden, Schultern.',
		mistakes: [
			{ wrong: 'Laut auf den Fersen landen.', fix: 'Auf den Fußballen landen, Knie leicht gebeugt.' }
		],
		stress: ['impact']
	},
	{
		id: 'march-in-place',
		idea: 'Auf der Stelle marschieren, Knie hoch. Puls hoch ohne Sprünge.',
		name: 'Laufen auf der Stelle',
		kind: 'time',
		short: 'Lockerer Puls zuhause, ohne Sprünge.',
		body: { feet: 'federnd', core: 'aktiv', shoulders: 'locker', breath: 'frei' },
		focus: ['Knie bis Hüfthöhe, Arme schwingen mit.'],
		steps: [
			'Aufrecht hinstellen, Füße hüftbreit.',
			'Abwechselnd die Knie bis Hüfthöhe anheben.',
			'Arme gegengleich mitschwingen, wie beim Laufen.',
			'Tempo langsam steigern, bis du warm wirst.'
		],
		feel: 'Puls, Hüfte, Beine.',
		mistakes: [{ wrong: 'Oberkörper lehnt nach hinten.', fix: 'Aufrecht bleiben, Bauch aktiv.' }]
	},

	// ================================================================ push
	{
		id: 'knee-pushup',
		muscles: ['chest-mid', 'triceps-lateral'],
		idea: 'Ein Liegestütz, aber auf den Knien: Körper wie ein Brett von Knie bis Kopf, Brust bis knapp über den Boden. Baut Brust und Arme auf.',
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
		muscles: ['chest-lower', 'triceps-lateral'],
		photo: true,
		idea: 'Ein Liegestütz mit den Händen auf einer Bank. Je höher die Hände, desto leichter.',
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
		tag: 'klassiker',
		muscles: ['chest-mid', 'triceps-lateral'],
		photo: true,
		idea: 'Der klassische Liegestütz auf Griffen: Brett von Ferse bis Kopf, Brust runter, hochdrücken.',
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
		mistakes: [
			{ wrong: 'Hüfte hängt durch.', fix: 'Gesäß und Bauch fest, Körper ein Brett.' },
			{ wrong: 'Ellbogen 90° zur Seite.', fix: 'Ellbogen etwa 45° schräg nach hinten.' }
		],
		stress: ['wrist_ext', 'elbow'],
		easier: 'knee-pushup'
	},
	{
		id: 'db-bench',
		tag: 'klassiker',
		muscles: ['chest-mid', 'triceps-lateral'],
		photo: true,
		idea: 'Auf der Bank liegen und zwei Hanteln von der Brust nach oben drücken. Die Kraftübung für die Brust.',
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
		tag: 'klassiker',
		muscles: ['chest-upper', 'delt-front'],
		photo: true,
		idea: 'Wie Bankdrücken, aber die Bank ist schräg gestellt. Trifft die obere Brust.',
		name: 'Schrägbankdrücken mit Kurzhanteln',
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
		mistakes: [
			{ wrong: 'Bank zu steil.', fix: 'Etwa 30°, sonst arbeitet vor allem die Schulter.' },
			{ wrong: 'Schultern rollen nach vorn.', fix: 'Schulterblätter bleiben gesetzt, auch oben.' }
		],
		stress: ['elbow'],
		home: 'knee-pushup'
	},
	{
		id: 'landmine-press',
		tag: 'geheimtipp',
		muscles: ['delt-front', 'chest-upper'],
		idea: 'Ein Ende einer Langhantel steckt in der Ecke, du drückst das andere schräg nach oben wie einen Speer. Schulterkraft, schonend fürs Gelenk.',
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
		mistakes: [
			{ wrong: 'Hohlkreuz beim Drücken.', fix: 'Gesäß und Bauch fest, Rippen unten.' },
			{ wrong: 'Arm drückt seitlich weg.', fix: 'Gerade vor der Schulter nach vorn oben drücken.' }
		],
		stress: ['overhead'],
		home: 'pike-pushup'
	},
	{
		id: 'pike-pushup',
		muscles: ['delt-front', 'triceps-lateral'],
		idea: 'Hüfte hoch wie ein umgedrehtes V, dann den Kopf vor den Händen Richtung Boden senken. Schulterkraft ohne Geräte.',
		name: 'Pike-Liegestütz',
		kind: 'reps',
		short: 'Hüfte hoch, Kopf Richtung Boden. Schulterkraft ohne Geräte.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'hoch', hands: 'gerade', breath: 'kraft' },
		focus: ['Hüfte hoch wie ein umgedrehtes V.', 'Kopf vor die Hände, nicht zwischen.'],
		steps: [
			'In die Liegestützposition gehen, Hände schulterbreit, am besten auf Griffen oder Fäusten.',
			'Mit den Füßen Richtung Hände laufen, bis die Hüfte hoch steht und der Körper ein umgedrehtes V bildet.',
			'Ellbogen beugen und den Kopf vor den Händen Richtung Boden senken, Ellbogen zeigen schräg nach hinten.',
			'Kurz vor dem Boden kraftvoll zurück nach oben drücken, bis die Arme gestreckt sind.'
		],
		feel: 'Schultern, Trizeps.',
		mistakes: [
			{
				wrong: 'Hüfte sinkt ab, es wird ein normaler Liegestütz.',
				fix: 'Hüfte bleibt hoch, Füße näher an die Hände.'
			},
			{
				wrong: 'Kopf zwischen die Hände senken.',
				fix: 'Kopf landet vor den Händen, so entsteht ein Dreieck.'
			}
		],
		stress: ['wrist_ext', 'overhead']
	},
	{
		id: 'cable-fly',
		muscles: ['chest-mid'],
		photo: true,
		idea: 'Zwischen zwei Seilzügen stehen und die Arme vor der Brust zusammenführen, als würdest du einen Baum umarmen. Brust in der Dehnung.',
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
			'Beide Seilzüge auf Schulterhöhe einstellen, Einzelgriffe einhängen.',
			'Griffe fassen, einen Schritt nach vorn in die Mitte, ein Fuß leicht vor dem anderen.',
			'Arme seitlich öffnen, Ellbogen leicht gebeugt und in diesem Winkel fixieren. Handflächen zeigen nach vorn.',
			'Hände in einem großen Bogen vor der Brust zusammenführen, als würdest du einen Baum umarmen. 1 s halten und die Brust fest zusammendrücken.',
			'In 2–3 s zurück, bis es in der Brust zieht, nicht weiter.'
		],
		feel: 'Brust, besonders in der Dehnung.',
		mistakes: [
			{
				wrong: 'Arme werden gebeugt und gestreckt wie beim Drücken.',
				fix: 'Ellbogenwinkel bleibt die ganze Zeit gleich, die Bewegung kommt nur aus der Schulter.'
			},
			{
				wrong: 'Zu weit nach hinten in die Dehnung.',
				fix: 'Nur so weit, wie die Schulter vorne ruhig bleibt.'
			}
		],
		stress: ['elbow']
	},

	// ================================================================ pull
	{
		id: 'assisted-pullup',
		tag: 'klassiker',
		muscles: ['lats', 'biceps'],
		idea: 'Ein Klimmzug, bei dem die Maschine unter deinen Knien mithilft. Kinn über die Griffe, Rücken stark machen.',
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
		muscles: ['lats', 'biceps'],
		idea: 'Oben an der Stange anfangen und dich ganz langsam herunterlassen. Brücke zum freien Klimmzug.',
		name: 'Negativ-Klimmzug',
		kind: 'reps',
		equipment: 'Klimmzugstange, Box',
		short: 'Von oben langsam ablassen. Brücke zum freien Klimmzug.',
		body: { core: 'aktiv', shoulders: 'gesetzt', hands: 'haken', breath: 'frei' },
		focus: ['5 s ablassen, gleichmäßig.'],
		steps: [
			'Eine Box unter die Klimmzugstange stellen.',
			'Stange mit neutralem oder schulterbreitem Griff fassen und mit Hilfe der Box in die obere Position springen, Kinn über der Stange.',
			'Schultern unten halten, Bauch aktiv.',
			'In 5 Sekunden gleichmäßig nach unten ablassen, bis die Arme lang sind.',
			'Auf die Box steigen und neu ansetzen.'
		],
		feel: 'Breiter Rücken, Bizeps.',
		mistakes: [
			{ wrong: 'Oben loslassen und fallen.', fix: 'Gleichmäßig ablassen, lieber weniger Wiederholungen.' }
		],
		stress: ['grip', 'elbow']
	},
	{
		id: 'lat-pulldown',
		tag: 'klassiker',
		muscles: ['lats'],
		photo: true,
		idea: 'Sitzend eine Stange von oben zur Brust ziehen, wie ein Klimmzug im Sitzen. Für einen breiten Rücken.',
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
		mistakes: [
			{
				wrong: 'Mit dem Oberkörper weit nach hinten ziehen.',
				fix: 'Nur leicht zurücklehnen, der Rücken zieht, nicht das Körpergewicht.'
			},
			{ wrong: 'Griff hinter den Kopf ziehen.', fix: 'Immer vor dem Kopf zur oberen Brust.' }
		],
		stress: ['grip'],
		home: 'towel-row'
	},
	{
		id: 'chest-supported-row',
		tag: 'klassiker',
		muscles: ['mid-back', 'delt-rear'],
		photo: true,
		idea: 'Bäuchlings auf der Schrägbank liegen und zwei Hanteln zur Hüfte rudern. Rücken stark, unterer Rücken hat Pause.',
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
		tag: 'klassiker',
		muscles: ['mid-back', 'lats'],
		photo: true,
		idea: 'Aufrecht sitzen und einen Griff zum Bauch ziehen, wie beim Rudern. Für den mittleren Rücken und eine gerade Haltung.',
		name: 'Rudern am Kabel',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Kabelzug oder Rudermaschine, neutraler Griff',
		short: 'Sitzend rudern. Aufrecht bleiben, der Rücken arbeitet.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'haken', breath: 'kraft' },
		focus: ['Oberkörper bleibt still, nur die Arme und Schulterblätter bewegen sich.'],
		steps: [
			'Auf die Bank setzen, Füße gegen die Platten, Knie leicht gebeugt.',
			'Neutralen Griff fassen, Oberkörper aufrecht, Arme lang, Schultern bleiben unten.',
			'Zuerst die Schulterblätter zusammenziehen, dann den Griff zum Bauchnabel ziehen. Ellbogen streifen eng am Körper.',
			'Am Ende 1 s halten, Brust bleibt offen.',
			'In 2 s zurück, bis die Arme lang sind und die Schulterblätter vorne auseinandergleiten. Oberkörper bleibt aufrecht.'
		],
		feel: 'Mittlerer Rücken.',
		mistakes: [
			{
				wrong: 'Mit dem Oberkörper vor und zurück schaukeln.',
				fix: 'Oberkörper bleibt still, weniger Gewicht.'
			},
			{ wrong: 'Schultern ziehen zu den Ohren.', fix: 'Ellbogen Richtung Hosentaschen ziehen.' }
		],
		stress: ['grip'],
		home: 'towel-row'
	},
	{
		id: 'face-pull',
		tag: 'klassiker',
		muscles: ['delt-rear', 'traps'],
		photo: true,
		idea: 'Ein Seil zum Gesicht ziehen und die Hände auseinander, als würdest du deine Muskeln zeigen. Für gesunde Schultern.',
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
		muscles: ['mid-back'],
		idea: 'Unter einem stabilen Tisch liegen und die Brust zur Tischkante ziehen. Rudern ohne Geräte.',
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
		feel: 'Rücken zwischen den Schulterblättern, Bizeps.',
		mistakes: [
			{ wrong: 'Hüfte hängt durch.', fix: 'Gesäß fest, Körper gerade wie ein Brett.' },
			{ wrong: 'Tisch wackelt.', fix: 'Nur an einem sehr stabilen Tisch, sonst lieber Band-Übungen.' }
		],
		stress: ['grip']
	},
	{
		id: 'band-pull-apart',
		muscles: ['delt-rear'],
		photo: true,
		idea: 'Ein Band vor der Brust auseinanderziehen, bis es die Brust berührt. Hintere Schulter, überall machbar.',
		name: 'Band auseinanderziehen',
		kind: 'reps',
		equipment: 'Widerstandsband',
		short: 'Band vor der Brust auseinanderziehen. Hintere Schulter, überall machbar.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'locker', breath: 'kraft' },
		focus: ['Arme gestreckt, Band bis zur Brust.'],
		steps: [
			'Aufrecht stehen, Widerstandsband schulterbreit mit beiden Händen greifen.',
			'Arme gestreckt auf Schulterhöhe vor dem Körper halten.',
			'Band auseinanderziehen, bis es die Brust berührt. Schulterblätter kommen dabei zusammen.',
			'Langsam und kontrolliert zurück nach vorn.'
		],
		feel: 'Hintere Schulter, zwischen den Schulterblättern.',
		mistakes: [{ wrong: 'Schultern ziehen hoch.', fix: 'Schultern unten lassen, nur die Arme öffnen sich.' }]
	},

	// ================================================================ arms
	{
		id: 'hammer-curl',
		tag: 'klassiker',
		muscles: ['brachialis', 'grip'],
		photo: true,
		idea: 'Hanteln hochbeugen, die Daumen zeigen nach oben wie beim Hammer halten. Bizeps, schonend für Ellbogen.',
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
		muscles: ['biceps'],
		idea: 'Auf ein Band stellen und die Enden zu den Schultern beugen. Bizeps zuhause.',
		name: 'Curl mit Band',
		kind: 'reps',
		equipment: 'Widerstandsband',
		short: 'Bizeps-Curl mit dem Band unter den Füßen. Sanft für die Sehnen.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', hands: 'gerade', breath: 'kraft' },
		focus: ['Ellbogen am Körper, langsam zurück.'],
		steps: [
			'Mit beiden Füßen mittig auf das Band stellen.',
			'Die Enden greifen, Daumen zeigen nach vorn, Arme hängen gestreckt.',
			'Ellbogen an die Seiten, dann die Hände Richtung Schultern hochbeugen.',
			'In 3 Sekunden ablassen, bis die Arme gestreckt sind.'
		],
		feel: 'Bizeps, Unterarm.',
		mistakes: [{ wrong: 'Mit dem Oberkörper Schwung holen.', fix: 'Oberkörper still, Bauch aktiv.' }],
		stress: ['elbow']
	},
	{
		id: 'rope-pushdown',
		tag: 'klassiker',
		muscles: ['triceps-lateral'],
		photo: true,
		idea: 'Ein Seil am Kabelzug von der Brust nach unten drücken und unten auseinanderziehen. Für die Rückseite des Oberarms.',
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
		tag: 'klassiker',
		muscles: ['quads', 'glutes'],
		photo: true,
		idea: 'Eine Hantel wie einen Pokal vor der Brust halten und tief in die Hocke setzen. Beine und Rumpf.',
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
		muscles: ['quads', 'glutes'],
		idea: 'Hinsetzen, als wäre hinter dir ein Stuhl: Po tippt die Box an, sofort wieder hoch.',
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
		mistakes: [
			{ wrong: 'Auf die Box plumpsen lassen.', fix: 'Kontrolliert sinken und mit dem Po nur antippen.' },
			{ wrong: 'Knie fallen nach innen.', fix: 'Knie aktiv nach außen über die Zehen drücken.' }
		],
		harder: 'goblet-squat'
	},
	{
		id: 'db-rdl',
		tag: 'klassiker',
		muscles: ['ham-hip', 'glutes', 'lower-back'],
		photo: true,
		idea: 'Po nach hinten schieben, als wolltest du mit dem Hintern eine Tür zumachen, Hanteln gleiten an den Beinen runter. Beinrückseite und Gesäß.',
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
		muscles: ['ham-hip', 'glutes'],
		idea: 'Auf einem Bein stehen und nach vorn kippen wie eine Wippe, das freie Bein geht nach hinten. Balance und Gesäß.',
		name: 'Einbeiniges Kreuzheben',
		kind: 'reps',
		per_side: true,
		short: 'Auf einem Bein nach vorn kippen. Balance, Gesäß, Beinrückseite.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'frei' },
		focus: ['Becken bleibt gerade, nicht aufdrehen.'],
		steps: [
			'Auf einem Bein stehen, Knie leicht gebeugt, das andere Bein locker daneben.',
			'Hüfte nach hinten schieben und den Oberkörper nach vorn kippen. Das freie Bein geht gestreckt nach hinten, Oberkörper und Bein bleiben eine Linie.',
			'Bis der Oberkörper etwa waagerecht ist oder es hinten im Oberschenkel deutlich zieht.',
			'Über das Gesäß des Standbeins wieder aufrichten. Nach allen Wiederholungen Seite wechseln.'
		],
		feel: 'Gesäß und Beinrückseite des Standbeins.',
		mistakes: [{ wrong: 'Becken dreht nach außen auf.', fix: 'Beide Hüftknochen zeigen zum Boden.' }]
	},
	{
		id: 'hip-thrust',
		tag: 'klassiker',
		muscles: ['glutes'],
		photo: true,
		idea: 'Schultern auf der Bank, Gewicht auf der Hüfte, Becken hochdrücken wie eine Brücke. Das stärkste Gesäß-Training.',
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
		mistakes: [
			{ wrong: 'Oben ins Hohlkreuz drücken.', fix: 'Kinn zur Brust, Rippen unten, nur das Gesäß hebt.' },
			{ wrong: 'Füße zu weit weg.', fix: 'Oben sollen die Schienbeine senkrecht stehen.' }
		],
		home: 'glute-bridge'
	},
	{
		id: 'reverse-lunge',
		tag: 'klassiker',
		muscles: ['glutes', 'quads'],
		photo: true,
		idea: 'Einen großen Schritt nach hinten machen und tief sinken, bis das hintere Knie fast den Boden berührt. Beine und Balance.',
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
		mistakes: [
			{
				wrong: 'Vorderes Knie schiebt weit über die Zehen.',
				fix: 'Schritt nach hinten etwas größer machen.'
			},
			{ wrong: 'Oberkörper kippt nach vorn.', fix: 'Brust aufrecht, Blick geradeaus.' }
		],
		stress: ['grip']
	},
	{
		id: 'step-up',
		muscles: ['quads', 'glutes'],
		photo: true,
		idea: 'Auf eine Box steigen wie auf eine hohe Treppenstufe, nur das obere Bein drückt. Beine für die Runden.',
		name: 'Aufsteiger',
		kind: 'reps',
		per_side: true,
		equipment: 'Box oder Bank, knapp Kniehöhe',
		short: 'Auf die Box steigen, nur mit dem oberen Bein drücken. Gut für Runden.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'kraft' },
		focus: ['Das obere Bein macht die Arbeit, unten nicht abspringen.'],
		steps: [
			'Vor eine Box oder Bank stellen, knapp unter Kniehöhe.',
			'Einen Fuß komplett auf die Box stellen, Knie über dem Fuß.',
			'Oberkörper leicht nach vorn, Gewicht auf das obere Bein.',
			'Über die Ferse des oberen Beins hochdrücken, bis du gerade stehst. Das untere Bein hilft nicht mit.',
			'Langsam und kontrolliert wieder absteigen, gleiches Bein bleibt oben. Nach allen Wiederholungen wechseln.'
		],
		feel: 'Oberschenkel, Gesäß.',
		mistakes: [
			{
				wrong: 'Mit dem unteren Bein abspringen.',
				fix: 'Unteres Bein nur leicht auf den Zehen, die Arbeit macht das obere.'
			},
			{ wrong: 'Knie fällt nach innen.', fix: 'Knie zeigt über den mittleren Zeh.' }
		]
	},
	{
		id: 'kb-deadlift',
		tag: 'geheimtipp',
		muscles: ['glutes', 'ham-hip'],
		idea: 'Eine Kettlebell zwischen den Füßen aufheben wie eine schwere Tasche, mit geradem Rücken. Lernt die Hüftbewegung.',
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
		mistakes: [
			{ wrong: 'Rücken wird rund.', fix: 'Brust raus, Schultern runter, erst dann aufstehen.' },
			{
				wrong: 'Kettlebell zu weit vor den Füßen.',
				fix: 'Kettlebell zwischen den Füßen, unter der Körpermitte.'
			}
		],
		stress: ['grip'],
		harder: 'kb-swing'
	},
	{
		id: 'kb-swing',
		tag: 'klassiker',
		muscles: ['glutes', 'ham-hip', 'lower-back'],
		photo: true,
		idea: 'Die Kettlebell zwischen den Beinen nach hinten schwingen und mit einem Hüftstoß nach vorn schießen. Puls und Gesäß.',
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
		muscles: ['quads'],
		photo: true,
		idea: 'Tiefe Kniebeuge ohne Gewicht, Arme nach vorn. Für zuhause und die Runden.',
		name: 'Kniebeuge ohne Gewicht',
		kind: 'reps',
		short: 'Tiefe Kniebeuge mit Körpergewicht. Für zuhause und Runden.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'kraft' },
		focus: ['Fersen unten, Knie nach außen, so tief es sauber geht.'],
		steps: [
			'Füße schulterbreit, Zehen leicht nach außen.',
			'Arme nach vorn strecken als Gegengewicht.',
			'Hüfte nach hinten unten, Knie nach außen über die Zehen.',
			'So tief, wie die Fersen unten bleiben und der Rücken gerade ist.',
			'Über die ganze Fußsohle hochdrücken, oben Gesäß anspannen.'
		],
		feel: 'Oberschenkel, Gesäß.',
		mistakes: [
			{ wrong: 'Knie fallen nach innen.', fix: 'Knie aktiv nach außen drücken.' },
			{ wrong: 'Fersen heben ab.', fix: 'Gewicht auf die ganze Fußsohle.' }
		]
	},

	// ================================================================ core
	{
		id: 'dead-bug',
		muscles: ['abs-lower'],
		photo: true,
		idea: 'Auf dem Rücken wie ein Käfer, Arme und Beine in der Luft, dann diagonal Arm und Bein strecken. Bauchspannung ohne Hohlkreuz.',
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
		feel: 'Tiefer Bauch.',
		mistakes: [
			{
				wrong: 'Unterer Rücken hebt vom Boden ab.',
				fix: 'Bewegung kleiner machen: Bein höher strecken, bis der Rücken unten bleibt.'
			},
			{ wrong: 'Schnell und hektisch.', fix: 'Langsam, 3 s strecken, lang ausatmen.' }
		]
	},
	{
		id: 'pallof',
		tag: 'geheimtipp',
		muscles: ['obliques', 'abs-lower'],
		photo: true,
		idea: 'Seitlich zum Kabelzug den Griff vor der Brust wegdrücken, ohne dich mitdrehen zu lassen. Bauch, der Drehung widersteht.',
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
		feel: 'Seitlicher Bauch.',
		mistakes: [
			{ wrong: 'Oberkörper dreht zum Kabel.', fix: 'Weniger Gewicht oder näher ans Kabel.' },
			{ wrong: 'Schultern ziehen hoch.', fix: 'Schultern unten, Arme drücken nur gerade nach vorn.' }
		]
	},
	{
		id: 'side-plank',
		muscles: ['obliques'],
		photo: true,
		idea: 'Seitlich auf dem Unterarm, die Hüfte hoch wie ein Brett. Seitlicher Bauch.',
		name: 'Seitstütz',
		kind: 'time',
		per_side: true,
		short: 'Auf dem Unterarm seitlich halten. Seitlicher Bauch, schont das Handgelenk.',
		body: { feet: 'verwurzelt', core: 'fest', shoulders: 'gesetzt', breath: 'frei' },
		focus: ['Hüfte hoch, Körper eine Linie.'],
		steps: [
			'Auf die Seite legen, Ellbogen direkt unter der Schulter, Unterarm nach vorn.',
			'Beine gestreckt übereinander oder unteres Knie gebeugt für die leichtere Version.',
			'Hüfte anheben, bis Kopf, Hüfte und Füße eine gerade Linie bilden.',
			'Halten und ruhig atmen, dann Seite wechseln.'
		],
		feel: 'Seitlicher Bauch.',
		mistakes: [
			{ wrong: 'Hüfte sackt ab.', fix: 'Hüfte aktiv zur Decke schieben oder unteres Knie absetzen.' }
		]
	},

	// ================================================================ rehab: elbow & wrist
	{
		id: 'forearm-flexor-stretch',
		idea: 'Arm gestreckt, Handfläche nach vorn, die Finger sanft zu dir ziehen. Dehnt den Unterarm bis zum Ellbogen.',
		name: 'Unterarm-Beuger dehnen',
		kind: 'time',
		per_side: true,
		short: 'Arm gestreckt, Finger sanft zurückziehen. Für verkürzte Unterarme und Ellbogen.',
		body: { shoulders: 'locker', hands: 'locker', breath: 'lang' },
		focus: ['Ellbogen so gerade wie möglich, nicht durchdrücken.', 'Die verkürzte Seite länger.'],
		steps: [
			'Arm auf Schulterhöhe nach vorn strecken.',
			'Handfläche nach vorn drehen, Finger zeigen nach unten.',
			'Ellbogen so gerade wie möglich machen, ohne ihn durchzudrücken.',
			'Mit der anderen Hand die Finger sanft Richtung Körper ziehen, bis es im Unterarm bis zum Ellbogen zieht.',
			'Halten und lang ausatmen.'
		],
		feel: 'Unterarm innen bis zum Ellbogen.',
		mistakes: [
			{ wrong: 'Ellbogen ist gebeugt.', fix: 'Arm strecken, sonst wird die Dehnung schwach.' },
			{ wrong: 'Zu fest ziehen.', fix: 'Nur bis zum Ziehen, Kribbeln heißt sofort lockerer.' }
		],
		stop: 'Kribbeln in den Fingern oder stechender Schmerz.'
	},
	{
		id: 'elbow-ext-door',
		idea: 'Hand an den Türrahmen, Arm gestreckt, Körper wegdrehen. Holt die Streckung im Ellbogen zurück.',
		name: 'Ellbogen strecken am Türrahmen',
		kind: 'time',
		per_side: true,
		short:
			'Hand an den Rahmen, Körper wegdrehen. Holt die Streckung im Ellbogen zurück und öffnet die Brust.',
		body: { feet: 'verwurzelt', shoulders: 'gesetzt', hands: 'locker', breath: 'lang' },
		focus: ['Daumen zeigt nach oben, Arm gestreckt.', 'Schulter bleibt unten, weg vom Ohr.'],
		steps: [
			'Neben einen Türrahmen stellen.',
			'Handfläche auf Schulterhöhe flach an den Rahmen legen, Daumen zeigt nach oben.',
			'Arm komplett strecken, ohne den Ellbogen durchzudrücken.',
			'Langsam den Oberkörper von der Hand wegdrehen, bis Bizeps, Ellbogen-Innenseite und Brust ziehen.',
			'Halten und lang ausatmen. Schulter bleibt unten.'
		],
		feel: 'Bizeps, Ellbogen innen, Brust.',
		mistakes: [
			{ wrong: 'Schulter zieht zum Ohr.', fix: 'Schulterblatt nach hinten unten, dann weiterdrehen.' },
			{ wrong: 'Ellbogen gebeugt.', fix: 'Arm ganz strecken, das ist der Kern der Übung.' }
		],
		stop: 'Kribbeln in den Fingern.'
	},
	{
		id: 'wrist-iso',
		muscles: ['wrist'],
		idea: 'Eine Hantel oder Flasche ruhig halten, ohne dass sich das Handgelenk bewegt. Beruhigt gereizte Sehnen.',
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
		mistakes: [
			{
				wrong: 'Gewicht zu schwer, die Hand zittert stark.',
				fix: 'Leichter nehmen, es soll anstrengend, aber ruhig sein.'
			},
			{ wrong: 'Handgelenk knickt ab.', fix: 'Hand bleibt gerade in Verlängerung des Unterarms.' }
		],
		stop: 'Schmerz über 3 von 10.'
	},
	{
		id: 'wrist-eccentric',
		muscles: ['wrist'],
		photo: true,
		idea: 'Mit der anderen Hand hochheben, allein ganz langsam absenken. Baut die Sehnen am Unterarm wieder auf.',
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
		mistakes: [
			{ wrong: 'Absenken zu schnell.', fix: 'Langsam bis 4 zählen.' },
			{ wrong: 'Zu schweres Gewicht.', fix: 'Start mit 2 kg, es darf nicht über 3 von 10 wehtun.' }
		],
		stop: 'Schmerz über 3 von 10.'
	},

	// ================================================================ mobility & stretching
	{
		id: 'finger-glides',
		idea: 'Die Finger nacheinander in fünf Formen bringen: gestreckt, Haken, Faust, gerade Faust, Tisch. Lässt die Sehnen sanft gleiten, gut für steife Finger.',
		name: 'Sehnengleiten Finger',
		kind: 'time',
		short: 'Fünf Handpositionen langsam nacheinander. Mobilisiert Fingersehnen und -gelenke ohne Last.',
		body: { shoulders: 'locker', hands: 'gerade', breath: 'frei' },
		focus: ['Jede Position 3 s halten, ganz bewusst.', 'Der verletzte Finger darf langsamer sein.'],
		steps: [
			'Unterarm aufrecht, Handgelenk gerade, Finger gestreckt und zusammen.',
			'Haken: nur die vorderen zwei Fingerglieder einrollen, die Knöchel bleiben gerade. 3 s.',
			'Faust: alle Finger komplett einrollen, Daumen außen. 3 s.',
			'Gerade Faust: Fingerspitzen berühren den Handballen, die vorderen Glieder bleiben gestreckt. 3 s.',
			'Tisch: Finger gestreckt, nur in den Knöcheln 90° beugen. 3 s. Dann wieder von vorn, beide Hände.'
		],
		feel: 'Leichtes Ziehen in Fingern und Handfläche.',
		mistakes: [
			{ wrong: 'Schnell durchklappen.', fix: 'Langsam, jede Position klar erkennbar.' },
			{
				wrong: 'In den Schmerz drücken.',
				fix: 'Nur so weit, wie es angenehm geht. Die Beweglichkeit kommt mit der Zeit.'
			}
		],
		stop: 'Stechender Schmerz oder Schwellung im Finger.'
	},
	{
		id: 'wrist-rocks',
		idea: 'Im Vierfüßlerstand die Handflächen flach am Boden und den Körper sanft vor und zurück wiegen. Holt die Streckung im Handgelenk Stück für Stück zurück.',
		name: 'Handgelenk wiegen',
		kind: 'reps',
		short:
			'Kontrollierte Last auf die gestreckten Handgelenke, in kleinen Schritten. Rehab für alte Handgelenkverletzungen.',
		body: { core: 'aktiv', shoulders: 'weit', hands: 'gerade', breath: 'frei' },
		focus: ['Nur so weit nach vorn, wie es angenehm zieht.', 'Jede Woche ein kleines Stück weiter.'],
		steps: [
			'Vierfüßlerstand, Hände schulterbreit flach am Boden, Finger zeigen nach vorn, Knie unter der Hüfte.',
			'Langsam das Gewicht nach vorn verlagern, die Schultern wandern vor die Hände. Die Handballen bleiben am Boden.',
			'Am Punkt, wo es im Handgelenk zieht, 2 s bleiben.',
			'Zurück nach hinten Richtung Fersen. Danach mit den Fingern nach hinten gedreht wiederholen, ganz vorsichtig.'
		],
		feel: 'Ziehen auf der Innenseite von Handgelenk und Unterarm.',
		mistakes: [
			{ wrong: 'Handballen heben ab.', fix: 'Weniger weit nach vorn, der Ballen bleibt unten.' },
			{ wrong: 'Ruckartig wiegen.', fix: 'Langsam, 2 s nach vorn, 2 s zurück.' }
		],
		stop: 'Stechen im Handgelenk. Dann auf Fäusten weitermachen oder auslassen.',
		stress: ['wrist_ext']
	},
	{
		id: 'squat-jump',
		tag: 'geheimtipp',
		muscles: ['quads', 'calves'],
		idea: 'Tief in die Kniebeuge, dann explosiv nach oben springen und weich landen. Puls hoch, Beine schnell.',
		name: 'Kniebeuge mit Sprung',
		kind: 'reps',
		short: 'Kniebeuge mit Strecksprung. Macht die Runden zuhause deutlich härter.',
		body: { feet: 'federnd', core: 'aktiv', shoulders: 'locker', breath: 'kraft' },
		focus: ['Leise landen, Knie über den Zehen.', 'Landung geht direkt in die nächste Kniebeuge.'],
		steps: [
			'Füße schulterbreit, Arme vor der Brust.',
			'In eine halbe bis tiefe Kniebeuge sinken.',
			'Explosiv nach oben springen, die Arme schwingen nach unten hinten.',
			'Weich auf den Fußballen landen, Knie federn ab und gehen direkt in die nächste Kniebeuge.'
		],
		feel: 'Oberschenkel, Gesäß, Puls.',
		mistakes: [
			{ wrong: 'Laut und steif landen.', fix: 'Leise auf den Fußballen, Knie weich.' },
			{ wrong: 'Knie fallen bei der Landung nach innen.', fix: 'Knie aktiv über die Zehen.' }
		],
		stop: 'Schmerz im Knie oder Sprunggelenk. Dann normale Kniebeugen.',
		stress: ['impact'],
		easier: 'squat-bw'
	},
	{
		id: 'deep-squat-hold',
		idea: 'So tief hocken wie ein Kind beim Spielen und dort bleiben. Hüfte, Sprunggelenk und Rücken.',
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
		feel: 'Hüfte, Leiste, Waden.',
		mistakes: [
			{
				wrong: 'Fersen heben ab.',
				fix: 'Füße breiter, Zehen mehr nach außen oder ein Buch unter die Fersen.'
			},
			{ wrong: 'Rücken komplett rund.', fix: 'Festhalten und die Brust nach vorn oben schieben.' }
		]
	},
	{
		id: 'kneeling-hip-flexor',
		photo: true,
		idea: 'Wie beim Heiratsantrag knien, Gesäß anspannen, Becken leicht nach vorn. Dehnt die Hüfte vom vielen Sitzen.',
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
			'Halbkniestand: ein Knie auf einem Kissen, der andere Fuß steht vorn, Knie über dem Knöchel.',
			'Oberkörper aufrecht, Hände auf dem vorderen Knie oder in die Hüfte.',
			'Gesäß des hinteren Beins fest anspannen und das Becken leicht einrollen, Steißbein nach unten.',
			'Becken langsam ein paar Zentimeter nach vorn schieben, bis es vorne in der Hüfte des hinteren Beins zieht.',
			'Halten, ruhig atmen. Nach der Zeit Seite wechseln.'
		],
		feel: 'Vorne in der Hüfte des hinteren Beins.',
		mistakes: [
			{ wrong: 'Ins Hohlkreuz fallen.', fix: 'Gesäß fester, Rippen nach unten, weniger weit nach vorn.' },
			{ wrong: 'Weit nach vorn schieben.', fix: 'Wenige Zentimeter reichen, wenn das Becken eingerollt ist.' }
		]
	},
	{
		id: 'hip-9090',
		idea: 'Wie ein Z am Boden sitzen: beide Knie im rechten Winkel, zeigen zur selben Seite. Dehnt die Hüfte von innen und außen.',
		name: '90/90-Sitz',
		kind: 'time',
		per_side: true,
		short: 'Beide Beine im 90°-Winkel am Boden. Innen- und Außendrehung der Hüfte, ideal beim Lernen.',
		body: { core: 'aktiv', shoulders: 'locker', breath: 'lang' },
		focus: ['Aufrecht sitzen, Brust über das vordere Schienbein.', 'Hände frei für die Karten.'],
		steps: [
			'Auf den Boden setzen. Das vordere Bein liegt vor dir, Knie 90° gebeugt, Schienbein quer vor dem Körper.',
			'Das hintere Bein liegt seitlich neben dir, ebenfalls Knie 90°, Schienbein zeigt nach hinten.',
			'Beide Knie zeigen in dieselbe Richtung, die Oberschenkel bilden zusammen etwa einen rechten Winkel.',
			'Aufrecht sitzen, beide Sitzbeinhöcker so gut es geht am Boden. Notfalls ein Kissen unter das Gesäß.',
			'Mit geradem Rücken leicht nach vorn über das vordere Schienbein lehnen, bis es im Gesäß zieht. Nach der Zeit die Beine wechseln.'
		],
		feel: 'Gesäß vorne, Hüfte innen hinten.',
		mistakes: [
			{ wrong: 'Rund zusammensacken.', fix: 'Brust nach vorn oben, die Bewegung kommt aus der Hüfte.' },
			{ wrong: 'Knie schmerzt.', fix: 'Winkel etwas öffnen oder Kissen unter das Gesäß.' }
		]
	},
	{
		id: 'seiza',
		idea: 'Auf den eigenen Fersen sitzen wie beim Judo. Dehnt Fußrücken und Oberschenkel vorn.',
		name: 'Fersensitz',
		kind: 'time',
		short: 'Auf den Fersen sitzen. Dehnt Fußrücken, Schienbein und Oberschenkel vorn.',
		body: { core: 'aktiv', shoulders: 'locker', breath: 'lang' },
		focus: ['Aufrecht sitzen, Kissen zwischen Po und Fersen, wenn es zu stark zieht.'],
		steps: [
			'Auf eine weiche Unterlage knien, Knie zusammen.',
			'Füße flach nach hinten ausstrecken, Fußrücken liegt am Boden.',
			'Langsam das Gesäß auf die Fersen setzen.',
			'Aufrecht sitzen, Schultern locker. Zu stark? Kissen zwischen Po und Fersen.',
			'Ruhig atmen, die Karten in den Händen.'
		],
		feel: 'Fußrücken, Schienbein, Oberschenkel vorn.',
		mistakes: [
			{ wrong: 'Schmerz im Knie.', fix: 'Kissen zwischen Po und Fersen, oder Zeit kürzen.' },
			{ wrong: 'Rund im Rücken zusammensacken.', fix: 'Scheitel nach oben, aufrecht sitzen.' }
		]
	},
	{
		id: 'calf-wall',
		photo: true,
		idea: 'Fußspitze an die Wand, Ferse unten, Hüfte zur Wand. Dehnt die Wade.',
		name: 'Wade an der Wand',
		kind: 'time',
		per_side: true,
		short: 'Fußballen an die Wand, Körper nach vorn. Für tiefere Kniebeugen.',
		body: { feet: 'verwurzelt', core: 'aktiv', breath: 'lang' },
		focus: ['Ferse am Boden, Knie gestreckt.'],
		steps: [
			'Vor eine Wand stellen.',
			'Fußballen eines Fußes an die Wand, Ferse bleibt am Boden.',
			'Bein gestreckt lassen.',
			'Hüfte langsam Richtung Wand schieben, bis es in der Wade zieht.',
			'Halten, ruhig atmen, dann Seite wechseln.'
		],
		feel: 'Wade.',
		mistakes: [
			{ wrong: 'Knie beugt sich.', fix: 'Bein gestreckt, sonst dehnst du nur die untere Wade.' },
			{ wrong: 'Ferse hebt ab.', fix: 'Fußballen tiefer an die Wand setzen.' }
		]
	},
	{
		id: 'couch-stretch',
		idea: 'Ein Schienbein senkrecht an Sofa oder Wand, das andere Bein vorn aufgestellt. Die stärkste Dehnung für Hüfte und Oberschenkel vorn.',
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
		idea: 'Auf der Seite liegen und den oberen Arm aufklappen wie eine Buchseite. Brust und Brustwirbelsäule.',
		name: 'Open Book',
		kind: 'reps',
		per_side: true,
		short: 'In Seitlage den Arm wie eine Buchseite aufklappen. Brustwirbelsäule und Brust.',
		body: { core: 'locker', shoulders: 'locker', breath: 'lang' },
		focus: ['Knie bleiben aufeinander, der Blick folgt der Hand.'],
		steps: [
			'Auf die Seite legen, Kopf auf einem Kissen.',
			'Knie 90° anwinkeln und übereinander legen. Mit der unteren Hand die Knie am Boden halten.',
			'Beide Arme gestreckt auf Schulterhöhe vor dir.',
			'Den oberen Arm in einem großen Bogen nach hinten aufklappen, der Blick folgt der Hand.',
			'Zurück und wiederholen. Beim letzten Mal 30 s offen liegen und lang ausatmen.'
		],
		feel: 'Brust, Brustwirbelsäule.',
		mistakes: [
			{ wrong: 'Knie rutschen auseinander.', fix: 'Knie bleiben aufeinander, sonst dreht nur das Becken.' },
			{ wrong: 'Arm mit Gewalt zum Boden drücken.', fix: 'Schwerkraft arbeiten lassen und ausatmen.' }
		]
	},
	{
		id: 'pec-doorway',
		idea: 'Unterarm an den Türrahmen, Körper wegdrehen. Öffnet Brust und vordere Schulter.',
		name: 'Brustdehnung am Türrahmen',
		kind: 'time',
		per_side: true,
		short: 'Unterarm an Rahmen oder Pfosten, Körper wegdrehen. Öffnet Brust und vordere Schulter.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'lang' },
		focus: ['Schulter bleibt hinten, nicht nach vorn rutschen.'],
		steps: [
			'Neben einen Türrahmen oder Pfosten stellen.',
			'Unterarm senkrecht an den Rahmen legen, Ellbogen genau auf Schulterhöhe, 90° gebeugt.',
			'Mit dem Bein derselben Seite einen kleinen Schritt nach vorn gehen.',
			'Brustkorb langsam vom Arm wegdrehen, bis es vorne in der Brust zieht.',
			'Halten und lang ausatmen. Im zweiten Durchgang den Ellbogen etwas höher setzen.'
		],
		feel: 'Brust, vordere Schulter.',
		mistakes: [
			{
				wrong: 'Schulter rutscht nach vorn, es zieht vorne im Gelenk.',
				fix: 'Schulterblatt nach hinten unten ziehen, weniger weit drehen.'
			},
			{ wrong: 'Ruckartig in die Dehnung.', fix: 'Langsam hineingehen, mit jedem Ausatmen ein Stück weiter.' }
		]
	},
	{
		id: 'sleeper-stretch',
		idea: 'Auf der Seite liegen und den unteren Unterarm sanft Richtung Boden drücken. Dehnt die hintere Schulter.',
		name: 'Sleeper-Stretch',
		kind: 'time',
		per_side: true,
		short:
			'In Seitlage den Unterarm sanft Richtung Boden drücken. Dehnt die hintere Schulter, wichtig nach Wurfsportarten.',
		body: { core: 'locker', shoulders: 'locker', breath: 'lang' },
		focus: ['Ganz sanft, nur bis zum Ziehen hinten in der Schulter.'],
		steps: [
			'Auf die Seite legen, ein Kissen unter den Kopf.',
			'Die untere Schulter liegt direkt unter dir, leicht nach vorn gerollt, damit du nicht auf dem Gelenk liegst.',
			'Den unteren Arm auf Schulterhöhe vor dich legen, Ellbogen 90° gebeugt, Finger zeigen zur Decke.',
			'Mit der oberen Hand den Unterarm am Handgelenk sanft Richtung Boden drücken.',
			'Nur bis es hinten in der Schulter zieht, halten und lang ausatmen.'
		],
		feel: 'Hintere Schulter.',
		mistakes: [
			{
				wrong: 'Zu stark drücken, es zwickt vorne.',
				fix: 'Ganz sanft, nur leichter Druck. Vorne darf es nie wehtun.'
			},
			{
				wrong: 'Auf dem Gelenk liegen.',
				fix: 'Oberkörper etwas nach hinten drehen, bis du auf dem Schulterblatt liegst.'
			}
		],
		stop: 'Schmerz vorne im Schultergelenk.'
	},
	{
		id: 'jefferson-curl',
		tag: 'geheimtipp',
		muscles: ['lower-back', 'ham-hip'],
		idea: 'Mit leichter Hantel Wirbel für Wirbel nach unten einrollen und wieder hoch. Macht Rücken und Beinrückseite beweglich und belastbar.',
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
		mistakes: [
			{
				wrong: 'Aus der Hüfte klappen statt rollen.',
				fix: 'Kinn zuerst zur Brust, dann Wirbel für Wirbel einrollen.'
			},
			{ wrong: 'Zu schwer oder zu schnell.', fix: 'Leichtes Gewicht, jede Wiederholung etwa 10 s.' }
		],
		stop: 'Stechender Schmerz im Rücken.',
		stress: ['spine']
	},
	{
		id: 'cossack-squat',
		tag: 'geheimtipp',
		muscles: ['adductors'],
		idea: 'Breiter Stand, tief auf ein Bein sinken, das andere bleibt gestreckt. Innenseite Oberschenkel und Hüfte.',
		name: 'Kosaken-Kniebeuge',
		kind: 'reps',
		per_side: true,
		short: 'Breiter Stand, seitlich tief auf ein Bein sinken. Innenseite Oberschenkel und Hüfte.',
		body: { feet: 'verwurzelt', core: 'aktiv', shoulders: 'gesetzt', breath: 'frei' },
		focus: ['Gestrecktes Bein: Zehen zur Decke.', 'Ferse des gebeugten Beins unten.'],
		steps: [
			'Sehr breiter Stand, Zehen leicht nach außen.',
			'Gewicht auf ein Bein verlagern und tief in dieses Knie sinken.',
			'Das andere Bein bleibt gestreckt, die Zehen zeigen zur Decke.',
			'Ferse des gebeugten Beins bleibt am Boden, Brust bleibt oben. Arme nach vorn als Gegengewicht.',
			'Über die Mitte zur anderen Seite wechseln.'
		],
		feel: 'Innenseite Oberschenkel, Leiste.',
		mistakes: [
			{ wrong: 'Ferse hebt ab.', fix: 'Nur so tief, wie die Ferse unten bleibt.' },
			{ wrong: 'Rücken wird rund.', fix: 'Brust aufrecht, notfalls an einem Pfosten festhalten.' }
		]
	},
	{
		id: 'pails-hip',
		idea: 'In der 90/90-Dehnung kurz gegen den Boden drücken, loslassen, tiefer sinken. Holt mehr aus der Dehnung.',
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
		feel: 'Gesäß, tiefe Hüfte.',
		mistakes: [
			{ wrong: 'Mit voller Kraft drücken.', fix: 'Etwa halbe Kraft, es soll fordern, nicht wehtun.' },
			{ wrong: 'Luft anhalten.', fix: 'Ruhig weiteratmen, beim Loslassen lang ausatmen.' }
		]
	},
	{
		id: 'legs-up-wall',
		idea: 'Auf dem Rücken, Beine senkrecht an die Wand, lange ausatmen. Zum Runterkommen.',
		name: 'Beine an die Wand',
		kind: 'time',
		short: 'Rückenlage, Beine senkrecht an der Wand. Ruhige Atmung zum Runterkommen.',
		body: { core: 'locker', shoulders: 'locker', breath: 'lang' },
		focus: ['4 s ein, 8 s aus.'],
		steps: [
			'Seitlich nah an eine Wand setzen.',
			'Auf den Rücken rollen und dabei die Beine senkrecht an der Wand hochlegen.',
			'Gesäß so nah an die Wand, wie es angenehm ist.',
			'Arme locker zur Seite, Handflächen nach oben.',
			'4 s durch die Nase einatmen, 8 s langsam ausatmen.'
		],
		feel: 'Ruhe, die Beine werden leicht.',
		mistakes: [{ wrong: 'Gedanklich weiter beim Lernstoff.', fix: 'Nur auf das lange Ausatmen achten.' }]
	}
];

/** Everything: the exercises of the plan plus the muscle catalog. */
export const EXERCISES: In[] = [...BASE, ...CATALOG];
