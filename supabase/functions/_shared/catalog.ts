// Muscle catalog: extra exercises behind the body in the Übungen tab.
// They are not part of the training plan; the chat can add them to it.
import type { z } from 'zod';
import type { Exercise } from './schema.ts';

export const CATALOG: z.input<typeof Exercise>[] = [
	{
		id: 'low-high-cable-fly',
		photo: true,
		idea: 'Die Griffe von tief unten in einem Bogen nach oben vor das Gesicht führen, als würdest du etwas hochschaufeln. Trifft gezielt die obere Brust.',
		name: 'Kabelzug von unten nach oben',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, zwei Griffe',
		short: 'Fliegende im Aufwärtsbogen. Die obere Brust arbeitet über den ganzen Weg unter Spannung.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen leicht gebeugt und fest.', 'Hände enden auf Kinnhöhe, nicht höher.'],
		steps: [
			'Beide Seilzüge ganz unten einstellen, Griffe fassen und einen Schritt nach vorn in die Mitte gehen.',
			'Arme seitlich tief neben den Hüften, Handflächen nach vorn, Ellbogen leicht gebeugt.',
			'Die Hände in einem Bogen nach vorn oben vor das Kinn führen und dort kurz zusammendrücken.',
			'In 3 s zurück nach unten, bis es in der oberen Brust zieht.'
		],
		feel: 'Obere Brust unter dem Schlüsselbein.',
		mistakes: [
			{
				wrong: 'Mit den Armen ziehen wie beim Curl.',
				fix: 'Ellbogenwinkel bleibt gleich, die Bewegung kommt aus der Schulter.'
			},
			{
				wrong: 'Schultern ziehen hoch.',
				fix: 'Schulterblätter gesetzt lassen, Hände nur bis Kinnhöhe.'
			}
		],
		stop: 'Schmerz vorne in der Schulter.',
		stress: [],
		muscles: ['chest-upper'],
		home: 'feet-elevated-pushup',
		tag: 'geheimtipp'
	},
	{
		id: 'feet-elevated-pushup',
		idea: 'Ein Liegestütz, bei dem die Füße auf einer Bank liegen. Der Körper zeigt schräg nach unten, dadurch arbeitet die obere Brust mehr.',
		name: 'Liegestütz mit erhöhten Füßen',
		kind: 'reps',
		load: false,
		equipment: 'Bank oder Stuhl, Liegestützgriffe',
		short: 'Schwerere Liegestütz-Variante für obere Brust und Schulter, ganz ohne Gewicht.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Körper ein Brett von Ferse bis Kopf.', 'Brust bis knapp über die Griffe.'],
		steps: [
			'Griffe schulterbreit auf den Boden, Handflächen zueinander.',
			'Füße hinten auf eine Bank oder einen Stuhl legen, Körper gerade.',
			'In 2 s absenken, Ellbogen 45° schräg nach hinten.',
			'Kraftvoll hochdrücken, oben Schulterblätter weit.'
		],
		feel: 'Obere Brust, vordere Schulter, Trizeps.',
		mistakes: [
			{
				wrong: 'Hüfte hängt durch.',
				fix: 'Gesäß und Bauch fest.'
			},
			{
				wrong: 'Kopf zuerst zum Boden.',
				fix: 'Die Brust führt, der Nacken bleibt lang.'
			}
		],
		stop: 'Stechen in Handgelenk oder Schulter.',
		stress: ['wrist_ext'],
		muscles: ['chest-upper', 'delt-front'],
		easier: 'knee-pushup'
	},
	{
		id: 'incline-machine-press',
		idea: 'Sitzend die Griffe schräg nach oben wegdrücken. Die Maschine führt die Bahn, du kannst sicher bis ans Limit gehen.',
		name: 'Schrägbankdrücken an der Maschine',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Schrägbank-Brustpresse',
		short: 'Geführte Schrägbankpresse für die obere Brust. Ideal für harte letzte Sätze.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Sitz so, dass die Griffe auf Höhe der oberen Brust sind.', 'Langsam zurück, unten kurz dehnen.'],
		steps: [
			'Sitzhöhe einstellen: Griffe auf Höhe der oberen Brust.',
			'Rücken fest an die Lehne, Schulterblätter zusammen und unten.',
			'Griffe kraftvoll nach vorn oben drücken, ohne die Ellbogen ganz durchzudrücken.',
			'In 3 s zurück, bis die Brust gedehnt ist.'
		],
		feel: 'Obere Brust, vordere Schulter.',
		mistakes: [
			{
				wrong: 'Schultern lösen sich von der Lehne.',
				fix: 'Schulterblätter bleiben fest an der Lehne.'
			},
			{
				wrong: 'Gewicht knallt zurück.',
				fix: 'Langsam ablassen, die Platten berühren sich nicht.'
			}
		],
		stop: 'Schmerz vorne in der Schulter.',
		stress: [],
		muscles: ['chest-upper', 'delt-front'],
		home: 'feet-elevated-pushup'
	},
	{
		id: 'machine-chest-press',
		photo: true,
		idea: 'Sitzend die Griffe gerade nach vorn wegdrücken. Die stabilste Art, die Brust schwer und sicher zu trainieren.',
		name: 'Brustpresse an der Maschine',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Brustpresse',
		short: 'Geführtes Drücken für die mittlere Brust, schont das Handgelenk mit neutralem Griff.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Griffe auf Brustwarzenhöhe.', '3 s zurück, 1 s nach vorn.'],
		steps: [
			'Sitz so einstellen, dass die Griffe auf Höhe der Brustwarzen sind.',
			'Neutralen Griff wählen, wenn möglich, Rücken an die Lehne.',
			'Nach vorn drücken, bis die Arme fast gestreckt sind.',
			'Langsam zurück, bis die Brust deutlich gedehnt ist.'
		],
		feel: 'Mitte der Brust, Trizeps.',
		mistakes: [
			{
				wrong: 'Schultern rollen nach vorn.',
				fix: 'Schulterblätter zusammen, Brust bleibt offen.'
			},
			{
				wrong: 'Zu kurzer Weg.',
				fix: 'Zurück bis in die Dehnung, dort wächst der Muskel am meisten.'
			}
		],
		stop: 'Ziehen am Ellbogen.',
		stress: [],
		muscles: ['chest-mid', 'triceps-lateral'],
		home: 'pushup',
		tag: 'klassiker'
	},
	{
		id: 'pec-deck',
		photo: true,
		idea: 'Die Arme wie eine Umarmung vor der Brust zusammenführen. Isoliert die Brust, ganz ohne Druck auf die Handgelenke.',
		name: 'Butterfly an der Maschine',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Butterfly-Maschine',
		short: 'Brust isoliert mit konstanter Spannung, gut als Abschluss.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Vorne 1 s fest zusammendrücken.', 'Hinten nur so weit, wie die Schulter ruhig bleibt.'],
		steps: [
			'Sitz so einstellen, dass die Griffe auf Schulterhöhe sind.',
			'Rücken an die Lehne, Ellbogen leicht gebeugt.',
			'Griffe vor der Brust zusammenführen und 1 s halten.',
			'In 3 s zurück, bis es in der Brust zieht.'
		],
		feel: 'Brust, vor allem innen.',
		mistakes: [
			{
				wrong: 'Mit Schwung zusammenklatschen.',
				fix: 'Kontrolliert, vorne bewusst halten.'
			},
			{
				wrong: 'Schultern kommen nach vorn.',
				fix: 'Brust raus, Schulterblätter gesetzt.'
			}
		],
		stop: 'Schmerz vorne in der Schulter.',
		stress: [],
		muscles: ['chest-mid'],
		tag: 'klassiker'
	},
	{
		id: 'svend-press',
		photo: true,
		idea: 'Zwei Scheiben flach zwischen den Händen zusammenpressen und vor der Brust nach vorn schieben. Die Brust arbeitet durch das Zusammendrücken.',
		name: 'Svend-Press',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Eine oder zwei Hantelscheiben',
		short: 'Kreative Brustübung mit leichtem Gewicht und viel Spannung.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Die Scheiben die ganze Zeit fest zusammenpressen.', 'Langsam, 2 s raus, 2 s zurück.'],
		steps: [
			'Zwei leichte Scheiben flach zwischen den Handflächen halten, auf Brusthöhe.',
			'Die Scheiben fest zusammendrücken, als wolltest du sie zerquetschen.',
			'Mit dieser Spannung die Arme gerade nach vorn strecken.',
			'Mit Spannung zurück an die Brust.'
		],
		feel: 'Mitte der Brust, schnell brennend.',
		mistakes: [
			{
				wrong: 'Drücken lässt nach.',
				fix: 'Der Druck zwischen den Händen ist die Übung, nie locker lassen.'
			}
		],
		stop: 'Schmerz im Handgelenk.',
		stress: [],
		muscles: ['chest-mid'],
		tag: 'geheimtipp'
	},
	{
		id: 'chest-dips',
		photo: true,
		idea: 'Am Barren stützen und mit vorgeneigtem Oberkörper absinken. Die Neigung nach vorn macht daraus eine der stärksten Übungen für die untere Brust.',
		name: 'Dips für die Brust',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Dip-Barren',
		short: 'Klassiker für untere Brust und Trizeps. Erst wenn die Schultern sich gut anfühlen.',
		body: {
			feet: 'locker',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Oberkörper etwa 30° nach vorn neigen.', 'Nur bis Oberarm parallel zum Boden.'],
		steps: [
			'Am Barren hochstützen, Arme gestreckt, Schultern weg von den Ohren.',
			'Beine leicht nach hinten, Oberkörper nach vorn neigen.',
			'Langsam absinken, bis die Oberarme etwa waagerecht sind.',
			'Kraftvoll hochdrücken, oben Schultern runter.'
		],
		feel: 'Untere Brust, Trizeps.',
		mistakes: [
			{
				wrong: 'Zu tief absinken.',
				fix: 'Nur bis Oberarm waagerecht, sonst leidet die Schulter.'
			},
			{
				wrong: 'Schultern ziehen zu den Ohren.',
				fix: 'Unten und oben aktiv runterdrücken.'
			}
		],
		stop: 'Schmerz vorne in der Schulter oder im Ellbogen.',
		stress: ['elbow'],
		muscles: ['chest-lower', 'triceps-lateral'],
		easier: 'assisted-dip',
		tag: 'klassiker'
	},
	{
		id: 'assisted-dip',
		photo: true,
		idea: 'Dips mit Gegengewicht unter den Knien. Gleiche Bewegung wie am Barren, aber genau dosierbar.',
		name: 'Dips an der Maschine',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Dip-Maschine mit Unterstützung',
		short: 'Der sichere Einstieg in Dips. Weniger Unterstützung heißt mehr Arbeit.',
		body: {
			feet: 'locker',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Leicht nach vorn lehnen für die Brust.', 'Unten kurz halten, nicht federn.'],
		steps: [
			'Gegengewicht so wählen, dass 10 saubere Wiederholungen gehen.',
			'Knie aufs Polster, Griffe fassen, Arme gestreckt.',
			'Langsam absinken, bis die Oberarme waagerecht sind.',
			'Hochdrücken, ohne die Ellbogen durchzuschlagen.'
		],
		feel: 'Untere Brust, Trizeps.',
		mistakes: [
			{
				wrong: 'Ruckartig nach unten fallen.',
				fix: '3 s absinken, die Kontrolle macht die Kraft.'
			}
		],
		stop: 'Schmerz in Schulter oder Ellbogen.',
		stress: ['elbow'],
		muscles: ['chest-lower', 'triceps-lateral'],
		harder: 'chest-dips'
	},
	{
		id: 'high-low-cable-fly',
		idea: 'Die Griffe von schräg oben nach unten vor den Bauch ziehen, wie zwei Schwerter, die sich kreuzen. Trifft die untere Brust.',
		name: 'Kabelzug von oben nach unten',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, zwei Griffe',
		short: 'Fliegende im Abwärtsbogen für die untere Brust.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Hände treffen sich vor dem Bauchnabel.', 'Brust bleibt offen, nicht rund werden.'],
		steps: [
			'Beide Seilzüge oben einstellen, Griffe fassen, einen Schritt nach vorn.',
			'Oberkörper leicht nach vorn, Arme seitlich oben, Ellbogen leicht gebeugt.',
			'Hände in einem Bogen nach unten vor den Bauch führen und zusammendrücken.',
			'In 3 s zurück nach oben in die Dehnung.'
		],
		feel: 'Untere Brust.',
		mistakes: [
			{
				wrong: 'Rund im Rücken zusammenklappen.',
				fix: 'Brust raus, nur die Arme bewegen sich.'
			}
		],
		stop: 'Schmerz vorne in der Schulter.',
		stress: [],
		muscles: ['chest-lower'],
		home: 'incline-pushup',
		tag: 'geheimtipp'
	},
	{
		id: 'decline-db-press',
		photo: true,
		idea: 'Auf einer leicht abwärts geneigten Bank liegen, Kopf tiefer als Hüfte, und die Hanteln nach oben drücken. Trifft die untere Brust, schont die Schulter.',
		name: 'Negativ-Bankdrücken mit Kurzhanteln',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhanteln, Negativbank',
		short: 'Drücken auf der Negativbank für die untere Brust.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'halten'
		},
		focus: ['Bank nur leicht negativ, 15–20°.', 'Handflächen zueinander.'],
		steps: [
			'Bank leicht negativ stellen, Beine unter den Polstern sichern.',
			'Hanteln über der Brust, Handflächen zueinander, Schulterblätter zusammen.',
			'Langsam neben die untere Brust absenken.',
			'Kraftvoll hochdrücken.'
		],
		feel: 'Untere Brust, Trizeps.',
		mistakes: [
			{
				wrong: 'Bank zu steil.',
				fix: 'Leichte Neigung reicht, sonst wird es unangenehm im Kopf.'
			}
		],
		stop: 'Schwindel oder Druck im Kopf: aufsetzen.',
		stress: ['elbow'],
		muscles: ['chest-lower', 'triceps-lateral'],
		home: 'incline-pushup'
	},
	{
		id: 'machine-shoulder-press',
		photo: true,
		idea: 'Sitzend die Griffe über den Kopf drücken, die Maschine hält die Bahn stabil. Kräftige Schultern ohne Balanceakt.',
		name: 'Schulterpresse an der Maschine',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Schulterpresse',
		short: 'Geführtes Überkopfdrücken, schonender als mit der Langhantel.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Rippen unten, kein Hohlkreuz.', 'Unten bis knapp unter Kinnhöhe.'],
		steps: [
			'Sitz so einstellen, dass die Griffe auf Schulterhöhe starten.',
			'Rücken an die Lehne, Bauch fest.',
			'Griffe nach oben drücken, bis die Arme fast gestreckt sind.',
			'In 2 s zurück bis auf Kinnhöhe.'
		],
		feel: 'Vordere und seitliche Schulter, Trizeps.',
		mistakes: [
			{
				wrong: 'Hohlkreuz beim Drücken.',
				fix: 'Bauch fest, unterer Rücken an der Lehne.'
			}
		],
		stop: 'Stechen in der Schulter.',
		stress: ['overhead'],
		muscles: ['delt-front', 'triceps-lateral'],
		home: 'pike-pushup',
		tag: 'klassiker'
	},
	{
		id: 'cable-front-raise',
		photo: true,
		idea: 'Den Griff mit gestrecktem Arm vor dem Körper bis auf Schulterhöhe heben. Das Kabel hält die Spannung auch unten.',
		name: 'Frontheben am Kabel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug unten, Griff oder Seil',
		short: 'Isolation der vorderen Schulter mit gleichmäßigem Zug.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Nur bis Schulterhöhe.', 'Kein Schwung aus dem Rücken.'],
		steps: [
			'Kabel ganz unten, mit dem Rücken zum Turm stellen, Griff zwischen den Beinen.',
			'Arm fast gestreckt, Bauch aktiv.',
			'Griff nach vorn oben bis auf Schulterhöhe heben.',
			'In 3 s zurück.'
		],
		feel: 'Vordere Schulter.',
		mistakes: [
			{
				wrong: 'Mit dem Oberkörper nach hinten lehnen.',
				fix: 'Weniger Gewicht, Oberkörper still.'
			}
		],
		stop: 'Schmerz vorne in der Schulter.',
		stress: [],
		muscles: ['delt-front']
	},
	{
		id: 'arnold-press',
		photo: true,
		idea: 'Hanteln vor dem Gesicht starten, Handflächen zu dir, und beim Hochdrücken nach außen aufdrehen. Die Schulter arbeitet aus mehreren Richtungen.',
		name: 'Arnold-Press',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln, Bank mit Lehne',
		short: 'Schulterdrücken mit Drehung, trifft vordere und seitliche Schulter.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Drehung gleichmäßig während des Drückens.', 'Leichtes Gewicht, saubere Bahn.'],
		steps: [
			'Aufrecht auf eine Bank mit Lehne setzen, Hanteln vor dem Gesicht, Handflächen zeigen zu dir.',
			'Beim Hochdrücken die Hände nach außen drehen.',
			'Oben zeigen die Handflächen nach vorn, Arme fast gestreckt.',
			'Auf demselben Weg zurückdrehen und absenken.'
		],
		feel: 'Vordere und seitliche Schulter.',
		mistakes: [
			{
				wrong: 'Drehen erst oben.',
				fix: 'Drehung und Drücken gleichzeitig.'
			}
		],
		stop: 'Schmerz in der Schulter oder im Handgelenk.',
		stress: ['overhead'],
		muscles: ['delt-front', 'delt-side'],
		tag: 'klassiker'
	},
	{
		id: 'cable-lateral-raise',
		idea: 'Mit einem Arm den Griff seitlich vom Körper weg bis auf Schulterhöhe führen. Breite Schultern, das Kabel zieht auch unten schon.',
		name: 'Seitheben am Kabel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug unten, Einzelgriff',
		short: 'Die beste Übung für die seitliche Schulter, mit Spannung über den ganzen Weg.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Mit dem Ellbogen führen, nicht mit der Hand.', 'Nur bis Schulterhöhe.'],
		steps: [
			'Seitlich neben den Kabelturm stellen, Kabel ganz unten, Griff mit der äußeren Hand vor dem Körper.',
			'Mit der freien Hand festhalten, leicht vom Turm weglehnen.',
			'Arm seitlich bis auf Schulterhöhe heben, Ellbogen leicht gebeugt.',
			'In 3 s zurück. Nach allen Wiederholungen Seite wechseln.'
		],
		feel: 'Seitliche Schulter.',
		mistakes: [
			{
				wrong: 'Schulter zieht zum Ohr.',
				fix: 'Schulter unten lassen, weniger Gewicht.'
			}
		],
		stop: 'Stechen in der Schulter.',
		stress: [],
		muscles: ['delt-side'],
		home: 'db-lateral-raise'
	},
	{
		id: 'db-lateral-raise',
		photo: true,
		idea: 'Die Arme seitlich anheben wie Flügel, bis auf Schulterhöhe. Der Klassiker für breite Schultern.',
		name: 'Seitheben mit Kurzhanteln',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Leichte Kurzhanteln',
		short: 'Seitliche Schulter mit leichtem Gewicht und vielen Wiederholungen.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen führt, kleiner Finger nicht höher als Daumen.', 'Langsam runter.'],
		steps: [
			'Aufrecht stehen, Hanteln seitlich, Oberkörper minimal nach vorn.',
			'Ellbogen leicht gebeugt.',
			'Arme seitlich bis auf Schulterhöhe heben.',
			'In 3 s zurück, unten nicht ganz ablegen.'
		],
		feel: 'Seitliche Schulter.',
		mistakes: [
			{
				wrong: 'Mit Schwung aus den Knien.',
				fix: 'Leichter nehmen, Körper bleibt still.'
			}
		],
		stop: 'Stechen in der Schulter.',
		stress: [],
		muscles: ['delt-side'],
		tag: 'klassiker'
	},
	{
		id: 'machine-lateral-raise',
		idea: 'Sitzend die Polster mit den Unterarmen seitlich nach oben drücken. Die Maschine nimmt jede Ausweichbewegung weg.',
		name: 'Seitheben an der Maschine',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Seitheben-Maschine',
		short: 'Seitliche Schulter isoliert, ideal für Dropsätze.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Mit den Ellbogen drücken, Hände locker.', 'Oben 1 s halten.'],
		steps: [
			'Sitz so einstellen, dass die Schulter auf Höhe der Drehachse ist.',
			'Unterarme an die Polster, Griffe locker.',
			'Arme seitlich bis Schulterhöhe drücken und 1 s halten.',
			'Langsam zurück.'
		],
		feel: 'Seitliche Schulter.',
		mistakes: [
			{
				wrong: 'Schultern ziehen hoch.',
				fix: 'Schultern unten, weniger Gewicht.'
			}
		],
		stop: 'Stechen in der Schulter.',
		stress: [],
		muscles: ['delt-side'],
		home: 'db-lateral-raise'
	},
	{
		id: 'cable-upright-row',
		photo: true,
		idea: 'Ein Seil vor dem Körper nach oben ziehen, die Ellbogen führen nach außen, bis knapp unter Brusthöhe. Seitliche Schulter mit viel Gewicht.',
		name: 'Aufrechtes Rudern am Kabel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug unten, Seil',
		short: 'Kräftige Übung für seitliche Schulter und Trapez, mit weitem Griff schulterschonend.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen höher als die Hände.', 'Nur bis zur unteren Brust.'],
		steps: [
			'Kabel unten, Seil mit beiden Händen greifen, aufrecht stehen.',
			'Hände schulterbreit am Seil.',
			'Ellbogen seitlich nach oben ziehen, bis die Hände auf Höhe der unteren Brust sind.',
			'Langsam ablassen.'
		],
		feel: 'Seitliche Schulter, Trapez.',
		mistakes: [
			{
				wrong: 'Zu hoch bis unters Kinn.',
				fix: 'Bis zur unteren Brust reicht, das schont die Schulter.'
			}
		],
		stop: 'Zwicken vorne in der Schulter.',
		stress: [],
		muscles: ['delt-side', 'traps']
	},
	{
		id: 'lu-raise',
		idea: 'Mit gestreckten Armen seitlich bis ganz über den Kopf heben, Daumen nach oben. Schon mit 2 kg extrem anstrengend.',
		name: 'Lu-Raise',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Ganz leichte Kurzhanteln oder Scheiben',
		short: 'Schulter über den ganzen Bewegungsumfang, stärkt und macht beweglich.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'hoch',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Daumen zeigen nach oben.', 'Sehr leichtes Gewicht.'],
		steps: [
			'Aufrecht stehen, sehr leichte Gewichte seitlich, Daumen nach vorn.',
			'Arme gestreckt seitlich nach oben heben.',
			'Weiter bis über den Kopf, die Hände treffen sich fast.',
			'Langsam auf dem gleichen Weg zurück.'
		],
		feel: 'Ganze Schulter, oberer Rücken.',
		mistakes: [
			{
				wrong: 'Zu schwer.',
				fix: 'Mit 1–2 kg starten, mehr braucht es nicht.'
			}
		],
		stop: 'Stechen in der Schulter über Kopf.',
		stress: ['overhead'],
		muscles: ['delt-side', 'delt-front'],
		tag: 'geheimtipp'
	},
	{
		id: 'reverse-pec-deck',
		idea: 'Andersherum an der Butterfly-Maschine sitzen und die Griffe nach hinten auseinanderziehen. Für die hintere Schulter und eine aufrechte Haltung.',
		name: 'Reverse Butterfly',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Butterfly-Maschine',
		short: 'Hintere Schulter isoliert, sehr schonend.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Arme fast gestreckt, Hände locker.', 'Hinten 1 s halten.'],
		steps: [
			'Mit der Brust zur Rückenlehne setzen, Griffe auf Schulterhöhe.',
			'Griffe locker fassen, Arme fast gestreckt.',
			'Arme in einem Bogen nach hinten öffnen, bis sie in einer Linie mit dem Körper sind.',
			'1 s halten, langsam zurück.'
		],
		feel: 'Hintere Schulter, zwischen den Schulterblättern.',
		mistakes: [
			{
				wrong: 'Schultern ziehen hoch.',
				fix: 'Schultern weg von den Ohren, weniger Gewicht.'
			}
		],
		stop: 'Schmerz in der Schulter.',
		stress: [],
		muscles: ['delt-rear', 'mid-back'],
		home: 'band-pull-apart'
	},
	{
		id: 'cable-rear-delt-fly',
		photo: true,
		idea: 'Die Kabel über Kreuz greifen und die Arme nach hinten auseinanderziehen. Kreative Variante mit Spannung über den ganzen Weg.',
		name: 'Hintere Schulter am Kabel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, zwei Seilzüge auf Schulterhöhe',
		short: 'Hintere Schulter mit gekreuzten Kabeln.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Arme bleiben fast gestreckt.', 'Nur die Arme bewegen sich.'],
		steps: [
			'Beide Seilzüge auf Schulterhöhe, ohne Griff: Kabelende über Kreuz greifen, rechte Hand das linke Kabel.',
			'In die Mitte stellen, Arme vor dem Körper gekreuzt.',
			'Arme nach hinten außen ziehen, bis sie seitlich gestreckt sind.',
			'Langsam zurück über Kreuz.'
		],
		feel: 'Hintere Schulter.',
		mistakes: [
			{
				wrong: 'Mit dem Rücken ziehen.',
				fix: 'Leichter, die Schulterblätter bewegen sich kaum.'
			}
		],
		stop: 'Schmerz in der Schulter.',
		stress: [],
		muscles: ['delt-rear'],
		home: 'band-pull-apart',
		tag: 'geheimtipp'
	},
	{
		id: 'prone-y-raise',
		idea: 'Bäuchlings auf der Schrägbank die Arme zu einem Y nach vorn oben heben. Stärkt die kleinen Muskeln, die die Schulter gesund halten.',
		name: 'Y-Heben auf der Schrägbank',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Schrägbank, leichte Kurzhanteln',
		short: 'Für unteren Trapez und hintere Schulter. Sehr wichtig für Werferschultern.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Daumen zeigen nach oben.', 'Schulterblätter nach hinten unten ziehen.'],
		steps: [
			'Schrägbank auf etwa 30°, bäuchlings drauflegen, Brust an der Kante.',
			'Leichte Hanteln hängen nach unten, Daumen nach oben.',
			'Arme gestreckt schräg nach vorn oben zu einem Y heben.',
			'2 s halten, langsam ablassen.'
		],
		feel: 'Zwischen und unter den Schulterblättern.',
		mistakes: [
			{
				wrong: 'Schultern ziehen zu den Ohren.',
				fix: 'Schulterblätter aktiv nach unten, weniger Gewicht.'
			}
		],
		stop: 'Schmerz in der Schulter.',
		stress: [],
		muscles: ['delt-rear', 'traps'],
		home: 'superman',
		tag: 'geheimtipp'
	},
	{
		id: 'straight-arm-pulldown',
		photo: true,
		idea: 'Mit fast gestreckten Armen eine Stange von oben bis zu den Oberschenkeln ziehen, als würdest du ein Seil runterziehen. Isoliert den breiten Rücken ohne Bizeps.',
		name: 'Überzüge am Kabel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug oben, Stange oder Seil',
		short: 'Lat-Isolation, perfekt um den breiten Rücken zu spüren.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Arme bleiben fast gestreckt.', 'Unten 1 s die Achseln zusammendrücken.'],
		steps: [
			'Kabel oben, Stange schulterbreit greifen, einen Schritt zurück.',
			'Oberkörper leicht nach vorn, Arme fast gestreckt vor dir.',
			'Stange in einem Bogen nach unten bis an die Oberschenkel ziehen.',
			'Langsam zurück nach oben, bis die Lats gedehnt sind.'
		],
		feel: 'Breiter Rücken unter den Achseln.',
		mistakes: [
			{
				wrong: 'Arme beugen sich.',
				fix: 'Ellbogen fest, die Bewegung kommt aus der Schulter.'
			}
		],
		stop: 'Schmerz im Ellbogen oder in der Schulter.',
		stress: [],
		muscles: ['lats'],
		tag: 'geheimtipp'
	},
	{
		id: 'single-arm-cable-row',
		idea: 'Einen Griff mit einem Arm zur Hüfte ziehen, mit leichter Drehung. Jede Seite arbeitet für sich, das gleicht Werfer-Ungleichgewichte aus.',
		name: 'Einarmiges Kabelrudern',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, Einzelgriff',
		short: 'Einseitiges Rudern für breiten und mittleren Rücken.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Ellbogen eng zur Hüfte.', 'Vorne ganz lang werden lassen.'],
		steps: [
			'Kabel auf Brusthöhe, Einzelgriff fassen, einen Schritt zurück, Schrittstellung.',
			'Arm lang nach vorn, Schulterblatt darf mitgehen.',
			'Griff zur Hüfte ziehen, Ellbogen streift am Körper.',
			'Langsam zurück, nach allen Wiederholungen Seite wechseln.'
		],
		feel: 'Breiter Rücken, zwischen den Schulterblättern.',
		mistakes: [
			{
				wrong: 'Oberkörper dreht weit mit.',
				fix: 'Leichte Drehung ja, der Rumpf bleibt stabil.'
			}
		],
		stop: 'Schmerz im Ellbogen.',
		stress: ['grip'],
		muscles: ['lats', 'mid-back']
	},
	{
		id: 'machine-row',
		idea: 'Brust ans Polster, Griffe nach hinten ziehen. Der Rücken arbeitet allein, der untere Rücken hat Pause.',
		name: 'Rudern an der Maschine',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Rudermaschine mit Brustpolster',
		short: 'Brustgestütztes Rudern an der Maschine, sehr schwer und sicher.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Brust bleibt am Polster.', 'Hinten 1 s Schulterblätter zusammen.'],
		steps: [
			'Sitz und Polster so einstellen, dass du die Griffe mit langen Armen erreichst.',
			'Brust ans Polster, Griffe fassen.',
			'Ellbogen nach hinten ziehen, Schulterblätter zusammen.',
			'Langsam zurück, vorne ganz lang werden.'
		],
		feel: 'Mittlerer Rücken.',
		mistakes: [
			{
				wrong: 'Brust löst sich vom Polster.',
				fix: 'Weniger Gewicht, die Brust bleibt dran.'
			}
		],
		stop: 'Schmerz im Ellbogen oder Mittelfinger.',
		stress: ['grip'],
		muscles: ['mid-back', 'lats'],
		home: 'towel-row',
		tag: 'klassiker'
	},
	{
		id: 'single-arm-db-row',
		photo: true,
		idea: 'Eine Hand und ein Knie auf der Bank, mit der anderen Hand die Hantel zur Hüfte ziehen. Der Klassiker für einen dicken Rücken.',
		name: 'Einarmiges Kurzhantelrudern',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhantel, Bank',
		short: 'Einseitiges Rudern mit großem Bewegungsweg.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Rücken flach wie ein Tisch.', 'Hantel zur Hüfte, nicht zur Brust.'],
		steps: [
			'Linke Hand und linkes Knie auf die Bank, rechter Fuß am Boden.',
			'Rücken gerade, Hantel hängt unter der Schulter.',
			'Hantel zur Hüfte ziehen, Ellbogen nah am Körper.',
			'Langsam ablassen, unten ganz lang. Dann Seite wechseln.'
		],
		feel: 'Breiter und mittlerer Rücken.',
		mistakes: [
			{
				wrong: 'Oberkörper dreht auf.',
				fix: 'Schultern bleiben parallel zur Bank.'
			}
		],
		stop: 'Schmerz im Ellbogen.',
		stress: ['grip'],
		muscles: ['mid-back', 'lats'],
		home: 'towel-row',
		tag: 'klassiker'
	},
	{
		id: 'db-shrug',
		photo: true,
		idea: 'Schwere Hanteln halten und die Schultern gerade zu den Ohren hochziehen. Für einen starken Nacken und oberen Trapez.',
		name: 'Schulterheben mit Kurzhanteln',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhanteln',
		short: 'Einfach, schwer, effektiv für den oberen Trapez.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'hoch',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Gerade hoch, nicht kreisen.', 'Oben 1 s halten.'],
		steps: [
			'Aufrecht stehen, Hanteln seitlich, Arme gestreckt.',
			'Schultern gerade nach oben zu den Ohren ziehen.',
			'Oben 1 s halten.',
			'Langsam ablassen und ganz lang werden.'
		],
		feel: 'Oberer Trapez, seitlich am Nacken.',
		mistakes: [
			{
				wrong: 'Schultern kreisen.',
				fix: 'Nur hoch und runter.'
			}
		],
		stop: 'Schmerz im Nacken.',
		stress: ['grip'],
		muscles: ['traps'],
		tag: 'klassiker'
	},
	{
		id: 'farmers-walk',
		photo: true,
		idea: 'Zwei schwere Gewichte nehmen und aufrecht gehen wie mit vollen Einkaufstaschen. Griff, Rumpf und Nacken arbeiten zusammen.',
		name: "Farmer's Walk",
		kind: 'time',
		load: true,
		increment: 2,
		equipment: 'Schwere Kurzhanteln oder Kettlebells',
		short: 'Tragen für Griffkraft, Rumpf und Haltung.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'frei'
		},
		focus: ['Aufrecht, Schultern unten.', 'Kurze, ruhige Schritte.'],
		steps: [
			'Zwei schwere Hanteln mit geradem Rücken aufheben.',
			'Aufrecht hinstellen, Schultern nach hinten unten, Bauch fest.',
			'Mit kurzen, kontrollierten Schritten gehen.',
			'Am Ende kontrolliert abstellen, mit geradem Rücken.'
		],
		feel: 'Unterarme, Trapez, Bauch.',
		mistakes: [
			{
				wrong: 'Nach vorn gebeugt laufen.',
				fix: 'Brust raus, Blick geradeaus.'
			}
		],
		stop: 'Schmerz im Mittelfinger oder Ellbogen: leichter oder Zughilfen.',
		stress: ['grip'],
		muscles: ['grip', 'traps'],
		tag: 'klassiker'
	},
	{
		id: 'wall-slides',
		idea: 'Mit Rücken und Armen an der Wand die Arme wie einen Schneeengel hochschieben. Aktiviert den unteren Trapez und macht die Schultern beweglich.',
		name: 'Wandgleiten',
		kind: 'reps',
		load: false,
		equipment: 'Wand',
		short: 'Schulterpflege ohne Geräte.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Unterarme bleiben an der Wand.', 'Rippen unten, Rücken flach.'],
		steps: [
			'Mit dem Rücken an eine Wand stellen, Füße eine Fußlänge davor.',
			'Arme wie ein W an die Wand, Unterarme und Handrücken berühren sie.',
			'Arme langsam nach oben schieben, ohne den Kontakt zu verlieren.',
			'Wieder zurück in das W, Schulterblätter nach unten ziehen.'
		],
		feel: 'Zwischen und unter den Schulterblättern.',
		mistakes: [
			{
				wrong: 'Hohlkreuz.',
				fix: 'Rippen runter, unterer Rücken flach an die Wand.'
			}
		],
		stop: 'Schmerz in der Schulter.',
		stress: [],
		muscles: ['traps', 'delt-rear']
	},
	{
		id: 'back-extension',
		photo: true,
		idea: 'In der Hyperextension-Bank den Oberkörper absenken und wieder bis zur Linie aufrichten. Stärkt den unteren Rücken und das Gesäß.',
		name: 'Rückenstrecker an der Bank',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Hyperextension-Bank',
		short: 'Kräftiger unterer Rücken als Schutz für alles andere.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Oben nur bis zur geraden Linie.', 'Gesäß anspannen beim Hochkommen.'],
		steps: [
			'Polster knapp unter die Hüftknochen einstellen, Füße fest.',
			'Arme vor der Brust kreuzen.',
			'Oberkörper mit geradem Rücken absenken.',
			'Bis zur geraden Linie aufrichten, Gesäß fest, nicht überstrecken.'
		],
		feel: 'Unterer Rücken, Gesäß.',
		mistakes: [
			{
				wrong: 'Oben ins Hohlkreuz.',
				fix: 'Nur bis zur Linie Kopf–Hüfte–Ferse.'
			}
		],
		stop: 'Stechen im Rücken.',
		stress: ['spine'],
		muscles: ['lower-back', 'glutes'],
		home: 'superman',
		tag: 'klassiker'
	},
	{
		id: 'superman',
		photo: true,
		idea: 'Bäuchlings liegen und Arme und Beine gleichzeitig leicht vom Boden heben, wie Superman im Flug. Stärkt den ganzen Rücken.',
		name: 'Superman halten',
		kind: 'time',
		load: false,
		equipment: 'Matte',
		short: 'Rückenstrecker ohne Geräte.',
		body: {
			feet: 'locker',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Nur leicht heben, Blick zum Boden.', 'Gesäß fest.'],
		steps: [
			'Bäuchlings auf die Matte legen, Arme nach vorn gestreckt.',
			'Gesäß anspannen.',
			'Arme, Brust und Beine wenige Zentimeter vom Boden heben.',
			'Halten und ruhig atmen, dann ablegen.'
		],
		feel: 'Unterer Rücken, Gesäß, Schultern.',
		mistakes: [
			{
				wrong: 'Kopf in den Nacken.',
				fix: 'Blick zum Boden, Nacken lang.'
			}
		],
		stop: 'Stechen im Rücken.',
		stress: ['spine'],
		muscles: ['lower-back', 'glutes']
	},
	{
		id: 'bayesian-curl',
		idea: 'Mit dem Rücken zum Kabel stehen und den Griff von hinten nach vorn hochbeugen. Der Bizeps arbeitet aus der vollen Dehnung, besonders wirksam.',
		name: 'Bayesian-Curl am Kabel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug unten, Einzelgriff',
		short: 'Bizeps-Curl aus der Dehnung, sportwissenschaftlich einer der besten.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen bleibt hinter dem Körper.', 'Unten ganz strecken.'],
		steps: [
			'Kabel unten, Rücken zum Turm, Einzelgriff in einer Hand, Schritt nach vorn.',
			'Arm hängt hinter dem Körper, Handfläche nach vorn.',
			'Griff nach vorn oben beugen, der Ellbogen bleibt hinten.',
			'In 3 s zurück in die Dehnung. Dann Seite wechseln.'
		],
		feel: 'Bizeps, besonders unten.',
		mistakes: [
			{
				wrong: 'Ellbogen wandert nach vorn.',
				fix: 'Oberarm bleibt hinter dem Körper.'
			}
		],
		stop: 'Ziehen innen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['biceps'],
		home: 'band-curl',
		tag: 'geheimtipp'
	},
	{
		id: 'incline-db-curl',
		photo: true,
		idea: 'Zurückgelehnt auf der Schrägbank liegen, die Arme hängen nach hinten, und die Hanteln hochbeugen. Lange Dehnung, starker Reiz.',
		name: 'Schrägbank-Curl',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln, Schrägbank',
		short: 'Bizeps aus der Dehnung, sehr wirksam für Muskelaufbau.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Arme hängen senkrecht.', 'Langsam runter, 3 s.'],
		steps: [
			'Schrägbank auf etwa 60°, zurücklehnen, Hanteln hängen senkrecht.',
			'Handflächen nach vorn.',
			'Hanteln hochbeugen, die Oberarme bleiben senkrecht.',
			'In 3 s zurück, unten ganz strecken.'
		],
		feel: 'Bizeps.',
		mistakes: [
			{
				wrong: 'Schultern kommen nach vorn.',
				fix: 'Rücken und Schultern an der Lehne.'
			}
		],
		stop: 'Ziehen innen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['biceps'],
		tag: 'geheimtipp'
	},
	{
		id: 'preacher-curl-machine',
		photo: true,
		idea: 'Die Oberarme liegen auf dem Polster, du beugst nur die Unterarme. Kein Schummeln möglich, der Bizeps arbeitet ganz allein.',
		name: 'Bizeps-Maschine',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Bizeps-Curl-Maschine (Scottbank)',
		short: 'Isolierter Bizeps, gut für Dropsätze.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Unten nicht ganz durchstrecken.', 'Oben 1 s halten.'],
		steps: [
			'Sitz so einstellen, dass die Achseln am Polster liegen.',
			'Griffe fassen, Arme fast gestreckt.',
			'Griffe zu den Schultern beugen, 1 s halten.',
			'In 3 s zurück, kurz vor ganz gestreckt umkehren.'
		],
		feel: 'Bizeps.',
		mistakes: [
			{
				wrong: 'Unten ruckartig durchstrecken.',
				fix: 'Kontrolliert, kurz vor dem Strecken umkehren schont den Ellbogen.'
			}
		],
		stop: 'Ziehen innen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['biceps']
	},
	{
		id: 'overhead-cable-extension',
		photo: true,
		idea: 'Mit dem Rücken zum Kabel das Seil von hinter dem Kopf nach vorn oben strecken. Trifft den langen Kopf des Trizeps, den größten Teil.',
		name: 'Überkopf-Trizeps am Seil',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, Seil',
		short: 'Trizeps aus der Dehnung, wichtig für Armumfang.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'hoch',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen zeigen nach vorn.', 'Hinten tief dehnen.'],
		steps: [
			'Kabel auf Kopfhöhe, Seil greifen, umdrehen, Schrittstellung.',
			'Ellbogen neben dem Kopf, Seil hinter dem Kopf.',
			'Arme nach vorn oben strecken.',
			'Langsam zurück hinter den Kopf.'
		],
		feel: 'Trizeps, besonders hinten oben.',
		mistakes: [
			{
				wrong: 'Ellbogen gehen weit auseinander.',
				fix: 'Ellbogen bleiben schulterbreit.'
			}
		],
		stop: 'Schmerz hinten im Ellbogen.',
		stress: ['elbow', 'overhead'],
		muscles: ['triceps-long'],
		home: 'close-grip-pushup',
		tag: 'geheimtipp'
	},
	{
		id: 'close-grip-pushup',
		photo: true,
		idea: 'Ein Liegestütz mit eng gesetzten Händen, die Ellbogen streifen am Körper. Trizeps ohne Geräte.',
		name: 'Enger Liegestütz',
		kind: 'reps',
		load: false,
		equipment: 'Liegestützgriffe oder Kurzhanteln',
		short: 'Trizeps-Variante des Liegestützes.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen eng am Körper.', 'Brett von Ferse bis Kopf.'],
		steps: [
			'Griffe etwa handbreit auseinander unter die Brust stellen.',
			'Füße hinten, Körper gerade.',
			'Absenken, die Ellbogen bleiben eng am Körper.',
			'Hochdrücken. Zu schwer? Auf die Knie.'
		],
		feel: 'Trizeps, Brust.',
		mistakes: [
			{
				wrong: 'Ellbogen gehen nach außen.',
				fix: 'Ellbogen am Körper entlang führen.'
			}
		],
		stop: 'Schmerz in Handgelenk oder Ellbogen.',
		stress: ['wrist_ext', 'elbow'],
		muscles: ['triceps-lateral', 'chest-mid'],
		easier: 'knee-pushup'
	},
	{
		id: 'cable-kickback',
		idea: 'Vorgebeugt den Unterarm nach hinten strecken, bis der Arm gerade ist. Der Trizeps ist ganz zusammengezogen, das brennt.',
		name: 'Trizeps-Kickback am Kabel',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Kabelzug unten, ohne Griff',
		short: 'Trizeps isoliert in der verkürzten Position.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Oberarm bleibt parallel zum Boden.', 'Hinten 1 s halten.'],
		steps: [
			'Kabel unten, Kabelende fassen, Oberkörper nach vorn beugen.',
			'Oberarm neben dem Körper parallel zum Boden, Ellbogen 90°.',
			'Unterarm nach hinten strecken, bis der Arm gerade ist, 1 s halten.',
			'Langsam zurück. Seite wechseln.'
		],
		feel: 'Trizeps.',
		mistakes: [
			{
				wrong: 'Oberarm schwingt mit.',
				fix: 'Nur der Unterarm bewegt sich.'
			}
		],
		stop: 'Schmerz im Ellbogen.',
		stress: ['elbow'],
		muscles: ['triceps-lateral']
	},
	{
		id: 'dead-hang',
		idea: 'Einfach an einer Stange hängen und die Schultern lang werden lassen. Stärkt den Griff und dehnt die Schultern sanft.',
		name: 'Hängen an der Stange',
		kind: 'time',
		load: false,
		equipment: 'Klimmzugstange',
		short: 'Griffkraft und Schulterdehnung in einem.',
		body: {
			feet: 'locker',
			core: 'aktiv',
			shoulders: 'hoch',
			hands: 'locker',
			breath: 'lang'
		},
		focus: ['Erst passiv hängen, später Schultern leicht aktiv.', 'Füße dürfen den Boden noch berühren.'],
		steps: [
			'Stange schulterbreit greifen, notfalls von einer Box aus.',
			'Langsam das Gewicht in die Hände geben.',
			'Schultern locker lassen, Körper lang.',
			'Ruhig atmen, kontrolliert absteigen.'
		],
		feel: 'Unterarme, Finger, Schultern.',
		mistakes: [
			{
				wrong: 'Mit Schwung hängen.',
				fix: 'Ruhig hängen, Füße zur Sicherheit nah am Boden.'
			}
		],
		stop: 'Schmerz im Mittelfinger oder Handgelenk.',
		stress: ['grip'],
		muscles: ['grip', 'lats'],
		tag: 'geheimtipp'
	},
	{
		id: 'reverse-curl',
		photo: true,
		idea: 'Wie ein Bizeps-Curl, aber die Handrücken zeigen nach oben. Stärkt die Außenseite des Unterarms und schützt den Ellbogen.',
		name: 'Curl im Obergriff',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln oder SZ-Stange',
		short: 'Unterarm-Strecker und Armbeuger, wichtig bei Ellbogenproblemen.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Handgelenk gerade.', 'Leichtes Gewicht.'],
		steps: [
			'Hanteln im Obergriff halten, Handrücken zeigen nach vorn.',
			'Ellbogen am Körper.',
			'Hochbeugen bis die Hände auf Schulterhöhe sind.',
			'In 3 s ablassen.'
		],
		feel: 'Unterarm außen.',
		mistakes: [
			{
				wrong: 'Handgelenk knickt ab.',
				fix: 'Hand bleibt in Verlängerung des Unterarms.'
			}
		],
		stop: 'Schmerz außen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['wrist', 'brachialis']
	},
	{
		id: 'cable-crunch',
		photo: true,
		idea: 'Vor dem Kabel knien und das Seil mit dem Oberkörper nach unten ziehen, als würdest du dich zusammenrollen. Bauch mit echtem Gewicht.',
		name: 'Kabel-Crunch kniend',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Kabelzug oben, Seil',
		short: 'Bauchtraining mit Gewicht, effektiver als hunderte Crunches.',
		body: {
			feet: 'locker',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Die Bewegung kommt aus dem Bauch, nicht aus der Hüfte.', 'Rippen Richtung Becken.'],
		steps: [
			'Kabel oben, Seil greifen, davor knien.',
			'Hände neben dem Kopf, Hüfte bleibt still.',
			'Oberkörper einrollen, Ellbogen Richtung Knie.',
			'Langsam aufrollen.'
		],
		feel: 'Gerader Bauch.',
		mistakes: [
			{
				wrong: 'Mit den Armen ziehen.',
				fix: 'Hände bleiben am Kopf, der Bauch rollt ein.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: [],
		muscles: ['abs-upper'],
		home: 'dead-bug',
		tag: 'klassiker'
	},
	{
		id: 'hanging-knee-raise',
		photo: true,
		idea: 'An der Stange hängen oder in der Dip-Station stützen und die Knie zur Brust ziehen. Unterer Bauch und Griff zugleich.',
		name: 'Hängendes Knieheben',
		kind: 'reps',
		load: false,
		equipment: 'Klimmzugstange oder Dip-Station',
		short: 'Unterer Bauch, ohne Schwung.',
		body: {
			feet: 'locker',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Becken einrollen, nicht nur Beine heben.', 'Kein Schwung.'],
		steps: [
			'An die Stange hängen oder in der Dip-Station mit gestreckten Armen stützen.',
			'Schultern aktiv, Körper ruhig.',
			'Knie zur Brust ziehen und das Becken einrollen.',
			'Langsam ablassen, ohne zu schwingen.'
		],
		feel: 'Unterer Bauch, Hüftbeuger.',
		mistakes: [
			{
				wrong: 'Schwingen.',
				fix: 'Langsamer, kurz unten stoppen.'
			}
		],
		stop: 'Schmerz im Mittelfinger: Dip-Station oder Schlaufen.',
		stress: ['grip'],
		muscles: ['abs-lower'],
		home: 'dead-bug',
		tag: 'klassiker'
	},
	{
		id: 'ab-wheel',
		photo: true,
		idea: 'Auf den Knien das Rad nach vorn rollen und mit dem Bauch wieder zurückziehen. Eine der härtesten Bauchübungen.',
		name: 'Ab-Wheel',
		kind: 'reps',
		load: false,
		equipment: 'Bauchroller',
		short: 'Anti-Streckung für einen sehr starken Rumpf.',
		body: {
			feet: 'locker',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Rücken bleibt rund, nicht durchhängen.', 'Nur so weit, wie du sicher zurückkommst.'],
		steps: [
			'Auf eine Matte knien, Rad unter den Schultern.',
			'Bauch fest, Becken leicht eingerollt.',
			'Langsam nach vorn rollen, so weit es kontrolliert geht.',
			'Mit dem Bauch zurückziehen.'
		],
		feel: 'Ganzer Bauch.',
		mistakes: [
			{
				wrong: 'Hüfte sackt durch, Hohlkreuz.',
				fix: 'Kürzerer Weg, Becken eingerollt.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: ['wrist_ext'],
		muscles: ['abs-upper', 'abs-lower'],
		easier: 'dead-bug'
	},
	{
		id: 'hollow-hold',
		idea: 'Auf dem Rücken wie eine Banane liegen, Schultern und Beine knapp über dem Boden, unterer Rücken am Boden. Turner-Bauch.',
		name: 'Hollow Hold',
		kind: 'time',
		load: false,
		equipment: 'Matte',
		short: 'Statische Bauchspannung, Grundlage für Athletik.',
		body: {
			feet: 'locker',
			core: 'fest',
			shoulders: 'locker',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Unterer Rücken bleibt am Boden.', 'Zu schwer? Knie anwinkeln.'],
		steps: [
			'Auf den Rücken legen, Arme über den Kopf strecken.',
			'Unteren Rücken in den Boden drücken.',
			'Schultern und gestreckte Beine knapp vom Boden heben.',
			'Halten und ruhig atmen.'
		],
		feel: 'Ganzer Bauch.',
		mistakes: [
			{
				wrong: 'Rücken hebt ab.',
				fix: 'Beine höher oder Knie anwinkeln.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: [],
		muscles: ['abs-lower']
	},
	{
		id: 'cable-woodchop',
		photo: true,
		idea: 'Den Griff diagonal von oben nach unten ziehen wie beim Holzhacken. Rotationskraft wie beim Werfen und Schlagen.',
		name: 'Holzhacker am Kabel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, Griff',
		short: 'Kraft aus der Drehung, sehr athletisch.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Die Drehung kommt aus Hüfte und Rumpf.', 'Arme bleiben lang.'],
		steps: [
			'Kabel oben, seitlich hinstellen, Griff mit beiden Händen.',
			'Füße schulterbreit, Knie leicht gebeugt.',
			'Griff diagonal nach unten zur anderen Hüfte ziehen, Hüfte dreht mit.',
			'Kontrolliert zurück. Seite wechseln.'
		],
		feel: 'Seitlicher Bauch.',
		mistakes: [
			{
				wrong: 'Nur aus den Armen.',
				fix: 'Becken und Brust drehen gemeinsam.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: [],
		muscles: ['obliques'],
		tag: 'geheimtipp'
	},
	{
		id: 'suitcase-carry',
		idea: 'Ein schweres Gewicht nur in einer Hand tragen und dabei kerzengerade gehen. Der seitliche Bauch hält dich aufrecht.',
		name: 'Koffer tragen',
		kind: 'time',
		load: true,
		increment: 2,
		equipment: 'Eine schwere Kurzhantel oder Kettlebell',
		short: 'Einseitiges Tragen gegen das Wegkippen.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'frei'
		},
		focus: ['Nicht zur Seite kippen.', 'Schultern auf gleicher Höhe.'],
		steps: [
			'Gewicht in eine Hand nehmen, aufrecht hinstellen.',
			'Bauch fest, Schultern gleich hoch.',
			'Mit ruhigen Schritten gehen.',
			'Nach der Zeit Hand wechseln.'
		],
		feel: 'Seitlicher Bauch, Griff.',
		mistakes: [
			{
				wrong: 'Zur Gewichtsseite hängen.',
				fix: 'Leichter, du bleibst senkrecht.'
			}
		],
		stop: 'Schmerz im Mittelfinger.',
		stress: ['grip'],
		muscles: ['obliques', 'grip'],
		tag: 'geheimtipp'
	},
	{
		id: 'landmine-rotation',
		idea: 'Das Ende einer Langhantel mit gestreckten Armen wie einen Regenbogen von einer Hüfte zur anderen führen. Kraftvolle Drehung.',
		name: 'Landmine-Rotation',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel in Landmine-Halter oder Ecke',
		short: 'Rotationskraft für Rumpf und Schultern.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Arme lang, die Hüfte dreht mit.', 'Langsam und kontrolliert.'],
		steps: [
			'Hantelende mit beiden Händen vor der Brust halten, Arme gestreckt.',
			'Breiter Stand, Bauch fest.',
			'Stange in einem Bogen zur rechten Hüfte führen, Hüfte dreht mit.',
			'Über oben zur linken Hüfte. Hin und zurück ist eine Wiederholung.'
		],
		feel: 'Seitlicher Bauch, Schultern.',
		mistakes: [
			{
				wrong: 'Rücken dreht ohne Hüfte.',
				fix: 'Füße und Hüfte drehen mit.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: ['spine'],
		muscles: ['obliques', 'delt-front'],
		tag: 'geheimtipp'
	},
	{
		id: 'bulgarian-split-squat',
		idea: 'Hinterer Fuß auf einer Bank, vorne tief in die Kniebeuge sinken. Eines der härtesten Beintrainings auf einem Bein.',
		name: 'Bulgarische Kniebeuge',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Bank, Kurzhanteln optional',
		short: 'Einbeinige Kniebeuge für Oberschenkel und Gesäß.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Vorderes Knie über dem Fuß.', 'Oberkörper leicht nach vorn für mehr Gesäß.'],
		steps: [
			'Rücken zu einer Bank, Fußrücken des hinteren Beins auf die Bank legen.',
			'Vorderer Fuß weit genug vorn, dass das Knie über dem Fuß bleibt.',
			'Tief absinken, bis der vordere Oberschenkel fast waagerecht ist.',
			'Über die vordere Ferse hochdrücken. Seite wechseln.'
		],
		feel: 'Oberschenkel vorn, Gesäß.',
		mistakes: [
			{
				wrong: 'Vorderer Fuß zu nah an der Bank.',
				fix: 'Weiter nach vorn stellen.'
			}
		],
		stop: 'Schmerz im Knie.',
		stress: ['grip'],
		muscles: ['quads', 'glutes'],
		home: 'reverse-lunge',
		tag: 'klassiker'
	},
	{
		id: 'hack-squat',
		photo: true,
		idea: 'Mit dem Rücken an der schrägen Platte tief in die Kniebeuge gehen. Die Maschine stützt den Rücken, die Oberschenkel bekommen alles.',
		name: 'Hackenschmidt-Kniebeuge',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Hackenschmidt-Maschine',
		short: 'Schwere Kniebeuge ohne Last auf der Wirbelsäule.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'halten'
		},
		focus: ['Fersen bleiben auf der Platte.', 'Tief und kontrolliert.'],
		steps: [
			'Schultern unter die Polster, Rücken an die Platte, Füße schulterbreit mittig.',
			'Sicherung lösen, Bauch fest.',
			'Langsam tief absinken, Knie zeigen über die Zehen.',
			'Über die ganze Fußsohle hochdrücken, Knie nicht durchdrücken.'
		],
		feel: 'Oberschenkel vorn.',
		mistakes: [
			{
				wrong: 'Fersen heben ab.',
				fix: 'Füße etwas höher auf die Platte.'
			}
		],
		stop: 'Schmerz im Knie.',
		stress: [],
		muscles: ['quads'],
		home: 'squat-bw',
		tag: 'klassiker'
	},
	{
		id: 'leg-extension',
		photo: true,
		idea: 'Sitzend die Unterschenkel nach vorn oben strecken. Isoliert die Oberschenkel vorn, langsam runter macht es intensiv.',
		name: 'Beinstrecker',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Beinstrecker-Maschine',
		short: 'Oberschenkel-Isolation, gut für Knieschutz.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Oben 1 s halten.', '3 s runter.'],
		steps: [
			'Rückenlehne so, dass die Knie an der Drehachse sind, Polster vorn über den Knöcheln.',
			'Griffe seitlich fassen.',
			'Beine strecken, oben 1 s die Oberschenkel anspannen.',
			'In 3 s zurück.'
		],
		feel: 'Oberschenkel vorn.',
		mistakes: [
			{
				wrong: 'Mit Schwung hochkicken.',
				fix: 'Langsamer, oben halten.'
			}
		],
		stop: 'Schmerz im Knie.',
		stress: [],
		muscles: ['quads'],
		tag: 'klassiker'
	},
	{
		id: 'leg-press',
		photo: true,
		idea: 'Liegend die Platte mit den Beinen wegdrücken. Sehr schwere Beinarbeit, sicher und ohne Balance.',
		name: 'Beinpresse',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Beinpresse',
		short: 'Grundübung für starke Beine.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'halten'
		},
		focus: ['Unterer Rücken bleibt an der Lehne.', 'Knie nicht durchdrücken.'],
		steps: [
			'Füße schulterbreit mittig auf die Platte.',
			'Rücken fest an die Lehne, Griffe fassen.',
			'Langsam absenken, bis die Knie etwa 90° gebeugt sind.',
			'Kraftvoll wegdrücken, oben Knie leicht gebeugt lassen.'
		],
		feel: 'Oberschenkel, Gesäß.',
		mistakes: [
			{
				wrong: 'Becken rollt unten ein.',
				fix: 'Nur so tief, wie der Rücken an der Lehne bleibt.'
			}
		],
		stop: 'Schmerz im Knie oder unteren Rücken.',
		stress: [],
		muscles: ['quads', 'glutes'],
		tag: 'klassiker'
	},
	{
		id: 'seated-leg-curl',
		photo: true,
		idea: 'Sitzend die Unterschenkel unter den Sitz ziehen. Im Sitzen ist der Beinbeuger gedehnt und wächst am besten.',
		name: 'Beinbeuger sitzend',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Beinbeuger-Maschine sitzend',
		short: 'Beinbeuger isoliert in der Dehnung.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Oberkörper leicht nach vorn.', 'Langsam zurück.'],
		steps: [
			'Lehne so einstellen, dass die Knie an der Drehachse sind, Polster über die Waden.',
			'Oberschenkelpolster fest.',
			'Unterschenkel nach unten hinten ziehen, unten 1 s halten.',
			'In 3 s zurück.'
		],
		feel: 'Hintere Oberschenkel.',
		mistakes: [
			{
				wrong: 'Hüfte hebt vom Sitz.',
				fix: 'Oberschenkelpolster fester einstellen.'
			}
		],
		stop: 'Krampf oder Schmerz im Knie.',
		stress: [],
		muscles: ['ham-knee'],
		home: 'nordic-curl',
		tag: 'klassiker'
	},
	{
		id: 'lying-leg-curl',
		photo: true,
		idea: 'Bäuchlings liegend die Fersen zum Po ziehen. Klassiker für die Oberschenkelrückseite.',
		name: 'Beinbeuger liegend',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Beinbeuger-Maschine liegend',
		short: 'Beinbeuger mit Fokus auf das Zusammenziehen.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Hüfte bleibt auf der Bank.', 'Oben 1 s halten.'],
		steps: [
			'Bäuchlings auf die Maschine, Knie knapp über der Kante, Polster über den Fersen.',
			'Griffe fassen, Hüfte runter.',
			'Fersen zum Po ziehen, 1 s halten.',
			'In 3 s ablassen.'
		],
		feel: 'Hintere Oberschenkel.',
		mistakes: [
			{
				wrong: 'Hüfte hebt ab.',
				fix: 'Weniger Gewicht, Becken bleibt unten.'
			}
		],
		stop: 'Krampf im Oberschenkel.',
		stress: [],
		muscles: ['ham-knee'],
		tag: 'klassiker'
	},
	{
		id: 'nordic-curl',
		photo: true,
		idea: 'Kniend die Füße festhalten lassen und den Körper ganz langsam nach vorn sinken lassen. Extrem wirksam gegen Verletzungen der Oberschenkelrückseite.',
		name: 'Nordic Curl',
		kind: 'reps',
		load: false,
		equipment: 'Partner, Sprossenwand oder Langhantel zum Festhaken',
		short: 'Exzentrisches Beinbeuger-Training, sportwissenschaftlich top.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['So langsam wie möglich fallen.', 'Hände fangen dich ab.'],
		steps: [
			'Auf eine weiche Matte knien, Fersen unter einer Stange oder von einem Partner gehalten.',
			'Körper gerade von Knie bis Kopf, Gesäß fest.',
			'So langsam wie möglich nach vorn sinken.',
			'Mit den Händen abfangen und mit Hilfe zurückdrücken.'
		],
		feel: 'Hintere Oberschenkel.',
		mistakes: [
			{
				wrong: 'In der Hüfte abknicken.',
				fix: 'Körper bleibt ein Brett.'
			}
		],
		stop: 'Stechen in der Oberschenkelrückseite.',
		stress: [],
		muscles: ['ham-knee'],
		tag: 'geheimtipp'
	},
	{
		id: 'adductor-machine',
		photo: true,
		idea: 'Sitzend die Beine gegen die Polster zusammendrücken. Stärkt die Innenseite der Oberschenkel und stabilisiert die Knie.',
		name: 'Adduktoren-Maschine',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Adduktoren-Maschine',
		short: 'Oberschenkel innen, wichtig für Hüfte und Knie.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Langsam öffnen.', 'Zusammen 1 s halten.'],
		steps: [
			'Beinpolster so weit öffnen, dass es innen angenehm zieht.',
			'Aufrecht sitzen.',
			'Beine zusammendrücken, 1 s halten.',
			'In 3 s öffnen.'
		],
		feel: 'Oberschenkel innen.',
		mistakes: [
			{
				wrong: 'Zu weit öffnen.',
				fix: 'Nur bis angenehm ziehend.'
			}
		],
		stop: 'Schmerz in der Leiste.',
		stress: [],
		muscles: ['adductors'],
		home: 'copenhagen-plank',
		tag: 'klassiker'
	},
	{
		id: 'copenhagen-plank',
		idea: 'Im Seitstütz das obere Bein auf eine Bank legen und die Hüfte hochdrücken. Die Innenseite des Oberschenkels hält dich.',
		name: 'Copenhagen-Plank',
		kind: 'time',
		load: false,
		equipment: 'Bank',
		short: 'Starke Adduktoren gegen Leistenverletzungen.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Hüfte hoch.', 'Zu schwer? Knie auf die Bank statt Fuß.'],
		steps: [
			'Seitlich neben eine Bank legen, Unterarm am Boden.',
			'Oberes Bein auf die Bank: Knie (leichter) oder Fuß (schwer).',
			'Hüfte heben, bis der Körper gerade ist, unteres Bein hängt locker.',
			'Halten, dann Seite wechseln.'
		],
		feel: 'Oberschenkel innen, seitlicher Bauch.',
		mistakes: [
			{
				wrong: 'Hüfte sackt ab.',
				fix: 'Leichtere Variante mit Knie auf der Bank.'
			}
		],
		stop: 'Schmerz in der Leiste.',
		stress: [],
		muscles: ['adductors', 'obliques'],
		tag: 'geheimtipp'
	},
	{
		id: 'sumo-goblet-squat',
		photo: true,
		idea: 'Sehr breiter Stand, Zehen nach außen, Gewicht vor der Brust tief runter. Trifft die Innenseite der Oberschenkel.',
		name: 'Sumo-Kniebeuge',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhantel oder Kettlebell',
		short: 'Breite Kniebeuge für Adduktoren und Gesäß.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'halten'
		},
		focus: ['Knie zeigen über die Zehen nach außen.', 'Oberkörper aufrecht.'],
		steps: [
			'Füße deutlich breiter als schulterbreit, Zehen 45° nach außen.',
			'Gewicht vor der Brust.',
			'Gerade nach unten sinken, Knie nach außen.',
			'Hochdrücken, oben Gesäß fest.'
		],
		feel: 'Oberschenkel innen, Gesäß.',
		mistakes: [
			{
				wrong: 'Knie fallen nach innen.',
				fix: 'Aktiv nach außen drücken.'
			}
		],
		stop: 'Schmerz in Knie oder Leiste.',
		stress: [],
		muscles: ['adductors', 'glutes'],
		home: 'cossack-squat'
	},
	{
		id: 'side-lunge',
		idea: 'Ein großer Schritt zur Seite und tief in dieses Bein sinken, das andere bleibt gestreckt. Kraft und Beweglichkeit für die Hüfte.',
		name: 'Seitlicher Ausfallschritt',
		kind: 'reps',
		load: false,
		equipment: 'Keine, Kurzhantel optional',
		short: 'Seitliche Bewegung, die im Alltagstraining fehlt.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Gesäß nach hinten.', 'Ferse bleibt unten.'],
		steps: [
			'Aufrecht stehen, Füße zusammen.',
			'Großer Schritt zur Seite.',
			'Gesäß nach hinten unten in das Schrittbein sinken, das andere Bein gestreckt.',
			'Kräftig zurückdrücken. Seiten abwechseln.'
		],
		feel: 'Oberschenkel innen, Gesäß.',
		mistakes: [
			{
				wrong: 'Knie schiebt weit über die Zehen.',
				fix: 'Gesäß weiter nach hinten.'
			}
		],
		stop: 'Schmerz im Knie.',
		stress: [],
		muscles: ['adductors', 'glutes']
	},
	{
		id: 'abductor-machine',
		photo: true,
		idea: 'Sitzend die Beine gegen die Polster nach außen drücken. Stärkt die Hüftaußenseite, die das Knie stabil hält.',
		name: 'Abduktoren-Maschine',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Abduktoren-Maschine',
		short: 'Hüfte außen und seitliches Gesäß.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Oberkörper leicht nach vorn für mehr Gesäß.', 'Außen 1 s halten.'],
		steps: [
			'Polster an die Außenseite der Knie.',
			'Aufrecht oder leicht nach vorn geneigt sitzen.',
			'Beine nach außen drücken, 1 s halten.',
			'Langsam zurück.'
		],
		feel: 'Hüfte außen, seitliches Gesäß.',
		mistakes: [
			{
				wrong: 'Mit Schwung.',
				fix: 'Langsam, außen halten.'
			}
		],
		stop: 'Schmerz in der Hüfte.',
		stress: [],
		muscles: ['abductors', 'glutes'],
		home: 'side-lying-leg-raise',
		tag: 'klassiker'
	},
	{
		id: 'cable-hip-abduction',
		idea: 'Mit einer Fußschlaufe das Bein seitlich wegführen. Gezielt für die Hüfte außen, jede Seite einzeln.',
		name: 'Bein abspreizen am Kabel',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Kabelzug unten, Fußschlaufe',
		short: 'Hüftabduktion stehend, gut für Kniestabilität.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Oberkörper bleibt aufrecht.', 'Langsam zurück.'],
		steps: [
			'Schlaufe um den äußeren Knöchel, seitlich zum Turm stellen.',
			'Am Turm festhalten.',
			'Bein gestreckt seitlich wegführen.',
			'In 2 s zurück. Seite wechseln.'
		],
		feel: 'Hüfte außen.',
		mistakes: [
			{
				wrong: 'Oberkörper kippt zur Seite.',
				fix: 'Kleinerer Weg, aufrecht bleiben.'
			}
		],
		stop: 'Schmerz in der Hüfte.',
		stress: [],
		muscles: ['abductors']
	},
	{
		id: 'side-lying-leg-raise',
		idea: 'In Seitlage das obere Bein gestreckt anheben, Ferse führt. Hüfte außen ohne Geräte.',
		name: 'Seitliches Beinheben',
		kind: 'reps',
		load: false,
		equipment: 'Matte',
		short: 'Einfach, aber richtig gemacht sehr intensiv.',
		body: {
			feet: 'locker',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Ferse führt, Zehen leicht nach unten.', 'Becken nicht nach hinten kippen.'],
		steps: [
			'Auf die Seite legen, unteres Bein leicht gebeugt.',
			'Oberes Bein gestreckt in Verlängerung des Körpers.',
			'Bein anheben, Ferse zuerst, Zehen zeigen leicht nach unten.',
			'Langsam ablassen. Seite wechseln.'
		],
		feel: 'Hüfte außen.',
		mistakes: [
			{
				wrong: 'Bein wandert nach vorn.',
				fix: 'Bein leicht hinter der Körperlinie.'
			}
		],
		stop: 'Schmerz in der Hüfte.',
		stress: [],
		muscles: ['abductors']
	},
	{
		id: 'lateral-band-walk',
		idea: 'Ein Band um die Knie oder Knöchel und in leichter Hocke seitwärts gehen. Die Hüfte außen brennt nach wenigen Schritten.',
		name: 'Seitwärts gehen mit Band',
		kind: 'reps',
		load: false,
		equipment: 'Mini-Band',
		short: 'Aktivierung der Hüfte, gut vor dem Beintraining.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'frei'
		},
		focus: ['Spannung auf dem Band halten.', 'Knie nach außen.'],
		steps: [
			'Band knapp über die Knie oder um die Knöchel.',
			'Leicht in die Knie, Oberkörper leicht nach vorn.',
			'Seitwärts kleine Schritte, das Band bleibt gespannt.',
			'Gleich viele Schritte zurück.'
		],
		feel: 'Hüfte außen, Gesäß.',
		mistakes: [
			{
				wrong: 'Füße kommen zusammen.',
				fix: 'Immer Spannung im Band lassen.'
			}
		],
		stop: 'Schmerz in der Hüfte.',
		stress: [],
		muscles: ['abductors', 'glutes']
	},
	{
		id: 'clamshell',
		idea: 'In Seitlage die Knie öffnen wie eine Muschel, die Füße bleiben zusammen. Weckt das seitliche Gesäß.',
		name: 'Muschel',
		kind: 'reps',
		load: false,
		equipment: 'Matte, Band optional',
		short: 'Hüfte außen, gut als Aufwärmen.',
		body: {
			feet: 'locker',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Becken bleibt still.', 'Oben 1 s halten.'],
		steps: [
			'Auf die Seite legen, Knie 90° gebeugt, Füße übereinander.',
			'Becken leicht nach vorn kippen.',
			'Oberes Knie öffnen, die Füße bleiben zusammen.',
			'Langsam schließen. Seite wechseln.'
		],
		feel: 'Seitliches Gesäß.',
		mistakes: [
			{
				wrong: 'Becken dreht mit nach hinten.',
				fix: 'Kleinerer Weg, Becken still.'
			}
		],
		stop: 'Schmerz in der Hüfte.',
		stress: [],
		muscles: ['abductors', 'glutes']
	},
	{
		id: 'standing-calf-raise',
		photo: true,
		idea: 'Auf einer Stufe stehen und auf die Zehenspitzen drücken, unten tief dehnen. Starke Waden für Sprung und Sprint.',
		name: 'Wadenheben stehend',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Wadenmaschine oder Stufe',
		short: 'Wade mit großem Bewegungsweg.',
		body: {
			feet: 'federnd',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Unten 2 s dehnen.', 'Oben 1 s halten.'],
		steps: [
			'Fußballen auf die Kante der Plattform, Schultern unter die Polster.',
			'Knie gestreckt, nicht durchgedrückt.',
			'Ganz hoch auf die Zehenspitzen drücken, 1 s halten.',
			'Langsam tief absenken, unten 2 s dehnen.'
		],
		feel: 'Wade.',
		mistakes: [
			{
				wrong: 'Kurz und schnell wippen.',
				fix: 'Volle Bewegung, langsam.'
			}
		],
		stop: 'Schmerz in der Achillessehne.',
		stress: [],
		muscles: ['calves'],
		home: 'single-leg-calf-raise',
		tag: 'klassiker'
	},
	{
		id: 'seated-calf-raise',
		photo: true,
		idea: 'Sitzend mit Gewicht auf den Knien die Fersen heben. Trifft den tieferen Wadenmuskel.',
		name: 'Wadenheben sitzend',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Wadenmaschine sitzend',
		short: 'Für den Schollenmuskel, unterstützt Sprunggelenk und Knie.',
		body: {
			feet: 'federnd',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Unten tief dehnen.', 'Oben halten.'],
		steps: [
			'Hinsetzen, Fußballen auf die Kante, Polster auf die Oberschenkel.',
			'Sicherung lösen.',
			'Fersen so hoch wie möglich drücken, 1 s halten.',
			'Langsam ganz tief absenken.'
		],
		feel: 'Untere Wade.',
		mistakes: [
			{
				wrong: 'Halber Weg.',
				fix: 'Unten ganz dehnen, oben ganz hoch.'
			}
		],
		stop: 'Schmerz in der Achillessehne.',
		stress: [],
		muscles: ['soleus'],
		tag: 'klassiker'
	},
	{
		id: 'leg-press-calf-raise',
		photo: true,
		idea: 'Nur die Fußballen auf der Platte und mit den Waden wegdrücken. Sehr schwer möglich, ohne den Rücken zu belasten.',
		name: 'Wadenheben an der Beinpresse',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Beinpresse',
		short: 'Schweres Wadentraining in der Beinpresse.',
		body: {
			feet: 'federnd',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Knie leicht gebeugt, nie verriegelt.', 'Sicherung in Reichweite.'],
		steps: [
			'In die Beinpresse setzen, Fußballen unten auf die Platte, Fersen frei.',
			'Knie fast gestreckt.',
			'Platte mit den Fußballen wegdrücken.',
			'Langsam zurück, tief dehnen.'
		],
		feel: 'Wade.',
		mistakes: [
			{
				wrong: 'Knie durchgedrückt.',
				fix: 'Leicht gebeugt lassen.'
			}
		],
		stop: 'Schmerz im Knie oder in der Achillessehne.',
		stress: [],
		muscles: ['calves'],
		tag: 'klassiker'
	},
	{
		id: 'single-leg-calf-raise',
		idea: 'Auf einem Bein an einer Treppenstufe hoch auf die Zehen und tief runter. Ohne Geräte überraschend schwer.',
		name: 'Einbeiniges Wadenheben',
		kind: 'reps',
		load: false,
		equipment: 'Stufe oder Treppe',
		short: 'Wade ohne Geräte, jede Seite einzeln.',
		body: {
			feet: 'federnd',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Langsam, unten dehnen.', 'Nur zum Gleichgewicht festhalten.'],
		steps: [
			'Mit einem Fußballen auf die Kante einer Stufe stellen, festhalten.',
			'Anderes Bein anwinkeln.',
			'Ganz hoch auf die Zehen drücken.',
			'Langsam tief absenken. Seite wechseln.'
		],
		feel: 'Wade.',
		mistakes: [
			{
				wrong: 'Mit den Armen hochziehen.',
				fix: 'Hand nur zum Balancieren.'
			}
		],
		stop: 'Schmerz in der Achillessehne.',
		stress: [],
		muscles: ['calves']
	},
	{
		id: 'pogo-jumps',
		idea: 'Schnelle kleine Sprünge nur aus den Fußgelenken, Knie fast gestreckt, wie ein Flummi. Macht Waden und Sehnen spritzig.',
		name: 'Pogo-Sprünge',
		kind: 'time',
		load: false,
		equipment: 'Keine',
		short: 'Reaktivkraft für Laufen und Springen.',
		body: {
			feet: 'federnd',
			core: 'fest',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'frei'
		},
		focus: ['Kurzer Bodenkontakt.', 'Knie bleiben fast gestreckt.'],
		steps: [
			'Füße hüftbreit, Arme locker.',
			'Knie fast gestreckt, nur aus den Sprunggelenken springen.',
			'So kurz wie möglich am Boden bleiben.',
			'Gleichmäßiger Rhythmus, bis die Zeit um ist.'
		],
		feel: 'Waden, Achillessehne.',
		mistakes: [
			{
				wrong: 'Aus den Knien springen.',
				fix: 'Nur die Fußgelenke arbeiten.'
			}
		],
		stop: 'Schmerz in der Achillessehne oder im Schienbein.',
		stress: ['impact'],
		muscles: ['calves'],
		tag: 'geheimtipp'
	},
	{
		id: 'chin-tuck',
		idea: 'Das Kinn gerade nach hinten schieben, als würdest du ein Doppelkinn machen. Gegen den Schreibtisch-Nacken.',
		name: 'Kinn zurückschieben',
		kind: 'reps',
		load: false,
		equipment: 'Keine',
		short: 'Tiefe Nackenmuskeln für gute Haltung.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'frei'
		},
		focus: ['Blick bleibt geradeaus.', '2 s halten.'],
		steps: [
			'Aufrecht sitzen oder stehen.',
			'Blick geradeaus.',
			'Kinn gerade nach hinten schieben, nicht nach unten nicken.',
			'2 s halten, lösen.'
		],
		feel: 'Tief im Nacken.',
		mistakes: [
			{
				wrong: 'Kopf nickt nach unten.',
				fix: 'Gerade nach hinten gleiten wie eine Schublade.'
			}
		],
		stop: 'Schwindel oder Kribbeln in den Armen.',
		stress: [],
		muscles: ['neck']
	},
	{
		id: 'neck-iso',
		photo: true,
		idea: 'Die Hand an Stirn, Hinterkopf oder Seite legen und mit dem Kopf leicht dagegen drücken, ohne Bewegung. Sanft stark machen.',
		name: 'Nacken halten',
		kind: 'time',
		load: false,
		equipment: 'Keine',
		short: 'Isometrisches Nackentraining in vier Richtungen.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'frei'
		},
		focus: ['Nur halbe Kraft.', 'Ruhig weiteratmen.'],
		steps: [
			'Hand an die Stirn legen.',
			'Kopf mit halber Kraft gegen die Hand drücken, nichts bewegt sich, 10 s.',
			'Gleich am Hinterkopf, dann an jeder Seite.',
			'Locker lassen.'
		],
		feel: 'Nacken rundherum.',
		mistakes: [
			{
				wrong: 'Zu fest drücken.',
				fix: 'Halbe Kraft reicht.'
			}
		],
		stop: 'Schmerz oder Schwindel.',
		stress: [],
		muscles: ['neck']
	},
	{
		id: 'plate-neck-flexion',
		photo: true,
		idea: 'Rücklings auf der Bank, Kopf über der Kante, eine leichte Scheibe auf der Stirn und das Kinn zur Brust führen. Kräftiger Vorder-Nacken.',
		name: 'Nackenbeugen mit Scheibe',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Bank, leichte Scheibe, Handtuch',
		short: 'Nacken vorn, ein Schutz für Kopf und Wirbelsäule im Sport.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Sehr leicht starten.', 'Langsam.'],
		steps: [
			'Rücklings auf eine Bank legen, Kopf frei über der Kante.',
			'Handtuch auf die Stirn, leichte Scheibe darauf, mit den Händen sichern.',
			'Kinn langsam zur Brust führen.',
			'Langsam zurück bis waagerecht.'
		],
		feel: 'Nacken vorn.',
		mistakes: [
			{
				wrong: 'Zu schwer, ruckartig.',
				fix: 'Mit 1–2,5 kg starten.'
			}
		],
		stop: 'Schmerz oder Schwindel.',
		stress: [],
		muscles: ['neck'],
		home: 'neck-iso'
	},
	{
		id: 'plate-neck-extension',
		photo: true,
		idea: 'Bäuchlings auf der Bank, Kopf über der Kante, leichte Scheibe am Hinterkopf und den Kopf heben. Stärkt die Nackenrückseite.',
		name: 'Nackenstrecken mit Scheibe',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Bank, leichte Scheibe, Handtuch',
		short: 'Nacken hinten für Haltung und Stabilität.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Nur bis zur Verlängerung der Wirbelsäule.', 'Langsam.'],
		steps: [
			'Bäuchlings auf eine Bank, Kopf frei über der Kante.',
			'Handtuch und leichte Scheibe an den Hinterkopf, mit den Händen sichern.',
			'Kopf heben bis in Verlängerung der Wirbelsäule.',
			'Langsam ablassen.'
		],
		feel: 'Nacken hinten.',
		mistakes: [
			{
				wrong: 'Kopf weit in den Nacken.',
				fix: 'Nur bis zur geraden Linie.'
			}
		],
		stop: 'Schmerz oder Schwindel.',
		stress: [],
		muscles: ['neck', 'traps'],
		home: 'neck-iso'
	},
	{
		id: 'neck-side-iso',
		photo: true,
		idea: 'Seitlich liegen oder stehen und den Kopf gegen die eigene Hand zur Seite drücken. Gleicht einseitige Belastung aus.',
		name: 'Nacken seitlich halten',
		kind: 'time',
		load: false,
		equipment: 'Keine',
		short: 'Seitlicher Nacken, sanft und sicher.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'frei'
		},
		focus: ['Halbe Kraft.', 'Beide Seiten gleich lang.'],
		steps: [
			'Aufrecht sitzen, Hand an die rechte Kopfseite.',
			'Kopf mit halber Kraft gegen die Hand drücken, nichts bewegt sich.',
			'10 bis 20 s halten.',
			'Seite wechseln.'
		],
		feel: 'Seitlicher Nacken.',
		mistakes: [
			{
				wrong: 'Schulter zieht hoch.',
				fix: 'Schultern unten lassen.'
			}
		],
		stop: 'Schmerz oder Kribbeln.',
		stress: [],
		muscles: ['neck']
	},
	{
		id: 'crunch-pause',
		photo: true,
		idea: 'Auf dem Rücken die Schultern einrollen und oben 2 s fest halten. Ohne Schwung wird der klassische Crunch richtig hart.',
		name: 'Crunch mit Pause',
		kind: 'reps',
		load: false,
		equipment: 'Matte',
		short: 'Oberer Bauch ohne Geräte, mit Halten statt Tempo.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Rippen Richtung Becken ziehen.', 'Oben 2 s halten, Kinn locker.'],
		steps: [
			'Auf den Rücken legen, Füße aufgestellt, Fingerspitzen an die Schläfen.',
			'Unteren Rücken leicht in den Boden drücken.',
			'Kopf und Schultern einrollen, bis die Schulterblätter knapp vom Boden sind, 2 s halten.',
			'Langsam ablegen.'
		],
		feel: 'Oberer Bauch.',
		mistakes: [
			{
				wrong: 'Am Kopf ziehen.',
				fix: 'Hände nur an den Schläfen, der Bauch rollt ein.'
			}
		],
		stop: 'Schmerz im Nacken oder unteren Rücken.',
		stress: [],
		muscles: ['abs-upper']
	},
	{
		id: 'reverse-crunch',
		photo: true,
		idea: 'Auf dem Rücken das Becken einrollen und die Knie Richtung Brust heben, als würdest du den Po vom Boden schälen. Trifft den unteren Bauch.',
		name: 'Reverse Crunch',
		kind: 'reps',
		load: false,
		equipment: 'Matte oder Bank',
		short: 'Unterer Bauch über das Einrollen des Beckens.',
		body: {
			feet: 'locker',
			core: 'fest',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Das Becken rollt, nicht nur die Beine.', 'Langsam ablassen.'],
		steps: [
			'Auf den Rücken legen, Hände neben dem Körper oder hinter dem Kopf an einer Bank festhalten.',
			'Knie 90° über der Hüfte.',
			'Becken einrollen und vom Boden heben, Knie Richtung Brust.',
			'In 3 s abrollen, bis das Becken wieder liegt.'
		],
		feel: 'Unterer Bauch.',
		mistakes: [
			{
				wrong: 'Mit Schwung die Beine werfen.',
				fix: 'Langsam, die Bewegung ist klein.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: [],
		muscles: ['abs-lower'],
		tag: 'geheimtipp'
	},
	{
		id: 'db-overhead-extension',
		photo: true,
		idea: 'Eine Hantel mit beiden Händen hinter dem Kopf absenken und nach oben strecken. Dehnt den langen Trizepskopf, den größten Teil des Arms.',
		name: 'Trizeps über Kopf mit Kurzhantel',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Eine Kurzhantel, Bank mit Lehne',
		short: 'Langer Trizepskopf aus der Dehnung.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'hoch',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen zeigen nach vorn.', 'Hinten tief, aber schmerzfrei.'],
		steps: [
			'Aufrecht auf eine Bank mit Lehne setzen, Hantel mit beiden Händen am oberen Kopf greifen.',
			'Hantel über den Kopf strecken.',
			'Langsam hinter den Kopf absenken, Ellbogen bleiben eng.',
			'Nach oben strecken.'
		],
		feel: 'Trizeps hinten oben.',
		mistakes: [
			{
				wrong: 'Hohlkreuz.',
				fix: 'Rippen unten, Rücken an der Lehne.'
			}
		],
		stop: 'Schmerz hinten im Ellbogen oder in der Schulter.',
		stress: ['elbow', 'overhead'],
		muscles: ['triceps-long']
	},
	{
		id: 'lying-db-extension',
		photo: true,
		idea: 'Auf der Bank liegen und die Hanteln neben den Kopf absenken, nur die Unterarme bewegen sich. Klassiker für dicke Trizeps.',
		name: 'Liegendes Trizepsstrecken',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln, Flachbank',
		short: 'Trizeps mit Kurzhanteln, neutraler Griff schont den Ellbogen.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Oberarme bleiben still.', 'Handflächen zueinander.'],
		steps: [
			'Auf die Flachbank legen, Hanteln über der Brust, Handflächen zueinander.',
			'Oberarme leicht schräg Richtung Kopf neigen.',
			'Hanteln neben die Ohren absenken, nur die Ellbogen beugen.',
			'Zurück nach oben strecken.'
		],
		feel: 'Trizeps.',
		mistakes: [
			{
				wrong: 'Ellbogen wandern nach außen.',
				fix: 'Ellbogen zeigen Richtung Decke.'
			}
		],
		stop: 'Schmerz im Ellbogen.',
		stress: ['elbow'],
		muscles: ['triceps-long', 'triceps-lateral']
	},
	{
		id: 'rope-hammer-curl',
		photo: true,
		idea: 'Ein Seil am Kabel mit Daumen nach oben hochbeugen. Trifft den Muskel unter dem Bizeps, der den Arm dicker macht, und schont den Ellbogen.',
		name: 'Hammer-Curl am Seil',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug unten, Seil',
		short: 'Armbeuger mit neutralem Griff am Kabel.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen am Körper.', 'Oben 1 s halten.'],
		steps: [
			'Kabel unten, Seil greifen, Daumen zeigen nach oben.',
			'Aufrecht stehen, Ellbogen an den Seiten.',
			'Seil zu den Schultern beugen, 1 s halten.',
			'In 3 s ablassen.'
		],
		feel: 'Armbeuger, Unterarm außen.',
		mistakes: [
			{
				wrong: 'Oberkörper schwingt.',
				fix: 'Leichter, Oberkörper still.'
			}
		],
		stop: 'Ziehen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['brachialis']
	},
	{
		id: 'bent-knee-calf-raise',
		idea: 'Auf einer Stufe stehen, Knie deutlich gebeugt, und die Fersen heben. Mit gebeugtem Knie arbeitet die tiefe Wade.',
		name: 'Wadenheben mit gebeugtem Knie',
		kind: 'reps',
		load: false,
		equipment: 'Stufe',
		short: 'Schollenmuskel ohne Geräte.',
		body: {
			feet: 'federnd',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Knie bleibt die ganze Zeit gebeugt.', 'Unten dehnen.'],
		steps: [
			'Mit den Fußballen auf eine Stufe stellen, festhalten.',
			'Knie etwa 30° beugen und so lassen.',
			'Fersen so hoch wie möglich drücken, 1 s halten.',
			'Langsam tief absenken.'
		],
		feel: 'Untere, tiefe Wade.',
		mistakes: [
			{
				wrong: 'Knie streckt sich mit.',
				fix: 'Knie bleibt gebeugt, sonst arbeitet die obere Wade.'
			}
		],
		stop: 'Schmerz in der Achillessehne.',
		stress: [],
		muscles: ['soleus']
	},
	{
		id: 'wall-sit-calf-raise',
		idea: 'Im Wandsitz sitzen und die Fersen abwechselnd oder zusammen heben. Brennt in Waden und Oberschenkeln zugleich.',
		name: 'Wandsitz mit Fersenheben',
		kind: 'reps',
		load: false,
		equipment: 'Wand',
		short: 'Tiefe Wade und Oberschenkel ohne Geräte.',
		body: {
			feet: 'federnd',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'frei'
		},
		focus: ['Rücken an der Wand, Knie 90°.', 'Fersen ganz hoch.'],
		steps: [
			'Rücken an die Wand, runterrutschen bis die Knie etwa 90° gebeugt sind.',
			'Füße hüftbreit, Knie über den Fersen.',
			'Beide Fersen heben und senken, ohne die Höhe zu verlieren.',
			'Bis die Wiederholungen geschafft sind, dann aufstehen.'
		],
		feel: 'Wade, Oberschenkel vorn.',
		mistakes: [
			{
				wrong: 'Po rutscht nach oben.',
				fix: 'Position halten, lieber weniger Wiederholungen.'
			}
		],
		stop: 'Schmerz im Knie.',
		stress: [],
		muscles: ['soleus', 'quads'],
		tag: 'geheimtipp'
	},
	{
		id: 'deficit-pushup',
		idea: 'Die Hände auf zwei Hanteln oder Griffe stellen und tiefer als die Hände absinken. Die Brust wird maximal gedehnt, genau dort wächst sie am meisten.',
		name: 'Liegestütz mit Defizit',
		kind: 'reps',
		load: false,
		equipment: 'Zwei Kurzhanteln oder Liegestützgriffe, erhöht',
		short: 'Liegestütz mit extra Bewegungsweg in der Dehnung.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Brust tiefer als die Hände.', 'Unten 1 s in der Dehnung halten.'],
		steps: [
			'Zwei Kurzhanteln oder hohe Griffe etwas breiter als schulterbreit auf den Boden stellen.',
			'Hände auf die Griffe, Körper ein Brett, notfalls auf den Knien.',
			'Langsam tiefer als die Griffe absinken, bis die Brust deutlich gedehnt ist, 1 s halten.',
			'Kraftvoll hochdrücken.'
		],
		feel: 'Brust, besonders in der Dehnung.',
		mistakes: [
			{
				wrong: 'Schultern rollen unten nach vorn.',
				fix: 'Schulterblätter zusammen, nur so tief wie angenehm.'
			}
		],
		stop: 'Stechen vorne in der Schulter.',
		stress: ['wrist_ext'],
		muscles: ['chest-mid', 'chest-lower'],
		easier: 'knee-pushup',
		tag: 'geheimtipp'
	},
	{
		id: 'lengthened-cable-fly',
		photo: true,
		idea: 'Erst volle Wiederholungen, dann am Ende nur noch kleine Bewegungen ganz hinten in der Dehnung. Nach aktuellen Studien besonders wirksam für Muskelwachstum.',
		name: 'Kabel-Fliegende mit Teilwiederholungen',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, zwei Griffe',
		short: 'Fliegende mit Teilwiederholungen in der Dehnung als Satz-Finale.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Wenn volle Wiederholungen nicht mehr gehen: halbe in der Dehnung.', 'Langsam und kontrolliert.'],
		steps: [
			'Kabel auf Schulterhöhe, Griffe fassen, ein Schritt nach vorn.',
			'Volle Fliegende machen, bis kurz vor dem Limit.',
			'Dann nur noch die hintere Hälfte der Bewegung: aus der Dehnung bis zur Mitte und zurück.',
			'So viele Teilwiederholungen wie sauber gehen.'
		],
		feel: 'Brust, intensives Brennen in der Dehnung.',
		mistakes: [
			{
				wrong: 'In die Schulter fallen.',
				fix: 'Brust bleibt offen, Ellbogen leicht gebeugt.'
			}
		],
		stop: 'Schmerz vorne in der Schulter.',
		stress: [],
		muscles: ['chest-mid'],
		tag: 'geheimtipp'
	},
	{
		id: 'incline-cable-fly',
		photo: true,
		idea: 'Auf der Schrägbank zwischen zwei Kabeln liegen und die Arme über der oberen Brust zusammenführen. Konstante Spannung für die obere Brust.',
		name: 'Schräge Kabel-Fliegende',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug, Schrägbank',
		short: 'Obere Brust isoliert mit Kabelspannung über den ganzen Weg.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Bank auf 30°.', 'Oben 1 s zusammendrücken.'],
		steps: [
			'Schrägbank zwischen zwei Kabelzüge stellen, Kabel unten.',
			'Hinlegen, Griffe fassen, Arme seitlich, Ellbogen leicht gebeugt.',
			'Arme in einem Bogen über der oberen Brust zusammenführen.',
			'Langsam zurück in die Dehnung.'
		],
		feel: 'Obere Brust.',
		mistakes: [
			{
				wrong: 'Arme werden gebeugt und gestreckt.',
				fix: 'Ellbogenwinkel bleibt gleich.'
			}
		],
		stop: 'Schmerz vorne in der Schulter.',
		stress: [],
		muscles: ['chest-upper'],
		tag: 'geheimtipp'
	},
	{
		id: 'single-arm-crossover',
		photo: true,
		idea: 'Mit einem Arm den Griff quer über den Körper bis zur anderen Hüfte ziehen. Die Hand kreuzt die Mitte, so zieht sich die Brust maximal zusammen.',
		name: 'Einarmiger Kabelzug über Kreuz',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Kabelzug, Einzelgriff',
		short: 'Einseitige Fliegende mit extra Zusammenziehen.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Hand über die Körpermitte hinaus.', 'Freie Hand an die Brust: spüre den Muskel.'],
		steps: [
			'Kabel auf Schulterhöhe oder etwas höher, seitlich hinstellen, Griff mit der äußeren Hand.',
			'Arm seitlich, leicht gebeugt, Brust offen.',
			'Griff quer über den Körper zur anderen Hüfte ziehen, 1 s halten.',
			'Langsam zurück. Seite wechseln.'
		],
		feel: 'Brust, besonders innen.',
		mistakes: [
			{
				wrong: 'Oberkörper dreht mit.',
				fix: 'Rumpf bleibt fest, nur der Arm wandert.'
			}
		],
		stop: 'Schmerz vorne in der Schulter.',
		stress: [],
		muscles: ['chest-mid', 'chest-lower'],
		tag: 'geheimtipp'
	},
	{
		id: 'behind-back-lateral',
		idea: 'Das Kabel läuft hinter deinem Rücken zur Hand. So startet die Schulter gedehnt, die Variante mit dem stärksten Reiz für breite Schultern.',
		name: 'Seitheben am Kabel hinter dem Rücken',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Kabelzug unten, Einzelgriff',
		short: 'Seitheben aus der Dehnung, Geheimtipp für Schulterbreite.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Mit dem Ellbogen führen.', 'Langsam zurück hinter den Körper.'],
		steps: [
			'Seitlich zum Kabelturm stellen, Kabel ganz unten.',
			'Griff mit der äußeren Hand fassen, das Kabel läuft hinter dem Rücken.',
			'Arm seitlich bis Schulterhöhe heben.',
			'In 3 s zurück, bis die Hand leicht hinter der Hüfte ist.'
		],
		feel: 'Seitliche Schulter.',
		mistakes: [
			{
				wrong: 'Schulter zieht hoch.',
				fix: 'Leichter, Schulter bleibt unten.'
			}
		],
		stop: 'Stechen in der Schulter.',
		stress: [],
		muscles: ['delt-side'],
		tag: 'geheimtipp'
	},
	{
		id: 'lean-away-lateral',
		idea: 'An einem Pfosten festhalten, weg davon lehnen und mit der äußeren Hand Seitheben machen. Die Schräglage verlängert den Weg der Schulter.',
		name: 'Seitheben weggelehnt',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhantel, Pfosten zum Festhalten',
		short: 'Seitheben mit größerem Bewegungsweg, ganz ohne Kabel.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Körper bleibt gerade wie ein Brett.', 'Bis Schulterhöhe.'],
		steps: [
			'Neben einen Pfosten stellen und ihn mit einer Hand fassen.',
			'Füße nah am Pfosten, Körper schräg weglehnen.',
			'Mit der äußeren Hand die Hantel seitlich bis Schulterhöhe heben.',
			'Langsam ablassen. Seite wechseln.'
		],
		feel: 'Seitliche Schulter.',
		mistakes: [
			{
				wrong: 'Mit Schwung.',
				fix: 'Langsam und ohne Hüftbewegung.'
			}
		],
		stop: 'Stechen in der Schulter.',
		stress: [],
		muscles: ['delt-side'],
		tag: 'geheimtipp'
	},
	{
		id: 'cable-y-raise',
		idea: 'Zwei Kabel über Kreuz greifen und die Arme schräg nach oben zu einem Y ziehen. Schulter und unterer Trapez arbeiten zusammen.',
		name: 'Y-Heben am Kabel',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Kabelzug, zwei Seilzüge unten',
		short: 'Kreative Schulterübung für Breite und gesunde Schulterblätter.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Daumen zeigen nach oben.', 'Nur bis zum Y, nicht höher.'],
		steps: [
			'Beide Kabel ganz unten, ohne Griff die Kabelenden über Kreuz greifen.',
			'In die Mitte stellen, Arme vor dem Körper gekreuzt.',
			'Arme schräg nach oben außen zu einem Y ziehen.',
			'Langsam zurück über Kreuz.'
		],
		feel: 'Seitliche Schulter, unterer Trapez.',
		mistakes: [
			{
				wrong: 'Schultern ziehen zu den Ohren.',
				fix: 'Schulterblätter nach unten, weniger Gewicht.'
			}
		],
		stop: 'Schmerz in der Schulter.',
		stress: ['overhead'],
		muscles: ['delt-side', 'traps'],
		tag: 'geheimtipp'
	},
	{
		id: 'meadows-row',
		idea: 'Seitlich neben dem Ende einer Langhantel stehen und es einarmig wie einen Rasenmäher hochziehen. Benannt nach einem Bodybuilder, Favorit vieler Profis.',
		name: 'Meadows-Rudern',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel in Landmine oder Ecke',
		short: 'Einarmiges Rudern mit großer Dehnung für den breiten Rücken.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Ellbogen nach hinten oben.', 'Unten ganz lang werden lassen.'],
		steps: [
			'Seitlich zum Stangenende stellen, Schrittstellung, Oberkörper nach vorn gebeugt.',
			'Freier Unterarm auf dem vorderen Oberschenkel.',
			'Das dicke Ende der Stange mit Obergriff fassen und zur Hüfte ziehen.',
			'Langsam ablassen bis in die Dehnung. Seite wechseln.'
		],
		feel: 'Breiter Rücken, hintere Schulter.',
		mistakes: [
			{
				wrong: 'Rücken wird rund.',
				fix: 'Brust raus, Rücken flach.'
			}
		],
		stop: 'Schmerz im unteren Rücken oder Ellbogen.',
		stress: ['grip', 'spine'],
		muscles: ['lats', 'mid-back'],
		tag: 'geheimtipp'
	},
	{
		id: 'kneeling-high-row',
		photo: true,
		idea: 'Kniend einen Griff von hoch oben zur Hüfte ziehen, mit leichter Drehung. Fühlt sich an wie ein einarmiger Klimmzug, nur kontrollierter.',
		name: 'Kniendes Rudern von oben',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Kabelzug oben, Einzelgriff',
		short: 'Lat-Übung mit voller Dehnung und Drehung.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Oben ganz lang werden.', 'Ellbogen zur Hüfte.'],
		steps: [
			'Kabel ganz oben, davor knien, Griff mit einer Hand.',
			'Arm lang nach oben, Oberkörper leicht zur Seite geneigt.',
			'Griff zur Hüfte ziehen, Ellbogen streift den Körper.',
			'Langsam zurück, oben dehnen. Seite wechseln.'
		],
		feel: 'Breiter Rücken.',
		mistakes: [
			{
				wrong: 'Mit dem Bizeps ziehen.',
				fix: 'Hand ist nur ein Haken, der Ellbogen führt.'
			}
		],
		stop: 'Schmerz im Ellbogen.',
		stress: ['grip'],
		muscles: ['lats'],
		tag: 'geheimtipp'
	},
	{
		id: 'db-pullover',
		photo: true,
		idea: 'Quer auf der Bank liegen und eine Hantel mit fast gestreckten Armen hinter den Kopf und zurück führen. Dehnt Lat und Brust zugleich, ein Klassiker der alten Schule.',
		name: 'Kurzhantel-Überzug',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhantel, Flachbank',
		short: 'Lat und Brust in einer weiten Bogenbewegung.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'hoch',
			hands: 'gerade',
			breath: 'lang'
		},
		focus: ['Arme fast gestreckt.', 'Hinten nur so weit, wie die Schulter frei ist.'],
		steps: [
			'Rücklings auf eine Bank legen, Hantel mit beiden Händen über der Brust.',
			'Arme fast gestreckt.',
			'Hantel in einem Bogen hinter den Kopf absenken, einatmen.',
			'Mit dem Rücken zurück über die Brust ziehen.'
		],
		feel: 'Breiter Rücken, Brust.',
		mistakes: [
			{
				wrong: 'Arme beugen stark.',
				fix: 'Ellbogen bleiben leicht gebeugt und fest.'
			}
		],
		stop: 'Schmerz in der Schulter.',
		stress: ['overhead'],
		muscles: ['lats', 'chest-mid'],
		tag: 'geheimtipp'
	},
	{
		id: 't-bar-row',
		photo: true,
		idea: 'Über der Stange stehen und sie mit beiden Händen zur Brust ziehen. Schweres Rudern für einen dicken Rücken.',
		name: 'T-Bar-Rudern',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'T-Bar oder Langhantel mit Griff',
		short: 'Klassisches schweres Rudern.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'halten'
		},
		focus: ['Rücken flach.', 'Brust raus.'],
		steps: [
			'Über die Stange stellen, Griff fassen, Knie gebeugt.',
			'Hüfte nach hinten, Rücken flach, Oberkörper etwa 45°.',
			'Griff zur unteren Brust ziehen, Schulterblätter zusammen.',
			'Kontrolliert ablassen.'
		],
		feel: 'Mittlerer Rücken.',
		mistakes: [
			{
				wrong: 'Rücken wird rund.',
				fix: 'Weniger Gewicht, Brust raus.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: ['grip', 'spine'],
		muscles: ['mid-back', 'lats'],
		tag: 'klassiker'
	},
	{
		id: 'spider-curl',
		photo: true,
		idea: 'Bäuchlings auf der Schrägbank, die Arme hängen senkrecht, und die Hanteln hochbeugen. Kein Schwung möglich, oben brennt es extrem.',
		name: 'Spider-Curl',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln, Schrägbank',
		short: 'Bizeps in der verkürzten Position, ideal zum Abschluss.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Oberarme senkrecht.', 'Oben 1 s fest zusammendrücken.'],
		steps: [
			'Schrägbank auf 45°, bäuchlings drauf, Brust an der Kante.',
			'Arme hängen senkrecht nach unten.',
			'Hanteln hochbeugen, oben 1 s halten.',
			'Langsam ablassen.'
		],
		feel: 'Bizeps, besonders oben.',
		mistakes: [
			{
				wrong: 'Ellbogen wandern nach vorn.',
				fix: 'Oberarme bleiben senkrecht.'
			}
		],
		stop: 'Ziehen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['biceps'],
		tag: 'geheimtipp'
	},
	{
		id: 'drag-curl',
		photo: true,
		idea: 'Beim Hochbeugen die Ellbogen nach hinten ziehen, die Hanteln gleiten am Körper hoch. Nimmt die Schulter raus, der Bizeps macht alles.',
		name: 'Drag-Curl',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln oder Stange',
		short: 'Bizeps-Curl ohne Hilfe der Schulter.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Hanteln schleifen am Körper.', 'Ellbogen gehen nach hinten.'],
		steps: [
			'Aufrecht stehen, Hanteln vor den Oberschenkeln.',
			'Beim Hochbeugen die Ellbogen nach hinten führen.',
			'Hanteln dicht am Körper bis zur Brust.',
			'Langsam auf demselben Weg zurück.'
		],
		feel: 'Bizeps.',
		mistakes: [
			{
				wrong: 'Hanteln entfernen sich vom Körper.',
				fix: 'Am Körper entlang ziehen.'
			}
		],
		stop: 'Ziehen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['biceps'],
		tag: 'geheimtipp'
	},
	{
		id: 'zottman-curl',
		photo: true,
		idea: 'Normal hochbeugen, oben die Hände umdrehen und im Obergriff langsam ablassen. Bizeps hoch, Unterarm runter: zwei Muskeln in einer Wiederholung.',
		name: 'Zottman-Curl',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln',
		short: 'Bizeps und Unterarmstrecker, gut für gesunde Ellbogen.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Oben drehen.', 'Runter in 3 s.'],
		steps: [
			'Aufrecht stehen, Hanteln im Untergriff.',
			'Hochbeugen bis Schulterhöhe.',
			'Oben die Hände drehen, Handrücken nach oben.',
			'Im Obergriff in 3 s ablassen, unten zurückdrehen.'
		],
		feel: 'Bizeps, Unterarm außen.',
		mistakes: [
			{
				wrong: 'Zu schwer für den Rückweg.',
				fix: 'Gewicht nach dem Obergriff wählen.'
			}
		],
		stop: 'Schmerz außen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['brachialis', 'wrist'],
		tag: 'geheimtipp'
	},
	{
		id: 'overhead-cable-curl',
		photo: true,
		idea: 'Zwischen zwei Kabeln auf Schulterhöhe die Hände zum Kopf beugen, wie die Doppelbizeps-Pose. Spaßige Pump-Übung.',
		name: 'Bizeps-Curl über Kopf',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Kabelzug, zwei Seilzüge oben',
		short: 'Bizeps mit Kabeln, sehr starkes Zusammenziehen.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Oberarme bleiben waagerecht.', '1 s Pose halten.'],
		steps: [
			'Beide Kabel auf Schulterhöhe oder höher, Griffe fassen, in die Mitte stellen.',
			'Arme seitlich gestreckt, Handflächen nach oben.',
			'Hände Richtung Kopf beugen, Oberarme bleiben waagerecht.',
			'1 s halten, langsam strecken.'
		],
		feel: 'Bizeps, besonders oben.',
		mistakes: [
			{
				wrong: 'Oberarme sinken ab.',
				fix: 'Weniger Gewicht, Oberarme oben.'
			}
		],
		stop: 'Ziehen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['biceps'],
		tag: 'geheimtipp'
	},
	{
		id: 'jm-press',
		photo: true,
		idea: 'Eine Mischung aus engem Bankdrücken und Trizepsstrecken: die Stange sinkt Richtung Kinn, die Ellbogen zeigen nach vorn. Erfunden für sehr starke Trizeps.',
		name: 'JM-Press',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel oder Multipresse, Flachbank',
		short: 'Schwere Trizepsübung, erst wenn der Ellbogen ruhig ist.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'halten'
		},
		focus: ['Ellbogen zeigen zu den Füßen.', 'Erst leicht.'],
		steps: [
			'Rücklings auf die Bank, Stange eng greifen, Arme gestreckt über der Brust.',
			'Ellbogen nach vorn Richtung Füße, nicht zur Seite.',
			'Stange Richtung Kinn absenken, die Ellbogen beugen und wandern leicht nach vorn.',
			'Kraftvoll zurück nach oben strecken.'
		],
		feel: 'Trizeps.',
		mistakes: [
			{
				wrong: 'Wie normales Bankdrücken.',
				fix: 'Ellbogen nach vorn, Stange zum Kinn.'
			}
		],
		stop: 'Schmerz im Ellbogen: Übung weglassen.',
		stress: ['elbow'],
		muscles: ['triceps-lateral'],
		tag: 'geheimtipp'
	},
	{
		id: 'tate-press',
		photo: true,
		idea: 'Rücklings die Hanteln über der Brust halten, Ellbogen nach außen, und die Hanteln zur Brust kippen. Ungewöhnlich, aber der Trizeps brennt.',
		name: 'Tate-Press',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln, Flachbank',
		short: 'Trizeps mit nach außen gekippten Ellbogen.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Leichtes Gewicht.', 'Nur die Unterarme bewegen sich.'],
		steps: [
			'Rücklings auf die Bank, Hanteln über der Brust, Handflächen zu den Füßen.',
			'Ellbogen zeigen nach außen.',
			'Hanteln zur Brust kippen, bis sie sich fast berühren.',
			'Zurück nach oben strecken.'
		],
		feel: 'Trizeps außen.',
		mistakes: [
			{
				wrong: 'Oberarme bewegen sich mit.',
				fix: 'Oberarme bleiben still.'
			}
		],
		stop: 'Schmerz im Ellbogen.',
		stress: ['elbow'],
		muscles: ['triceps-lateral'],
		tag: 'geheimtipp'
	},
	{
		id: 'katana-extension',
		idea: 'Den Griff schräg hinter dem Kopf hervor nach oben strecken, als würdest du ein Schwert vom Rücken ziehen. Langer Trizepskopf in voller Dehnung.',
		name: 'Katana-Strecken am Kabel',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Kabelzug, Einzelgriff',
		short: 'Einarmiges Trizepsstrecken aus der Dehnung.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'hoch',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen zeigt nach oben vorn.', 'Hinten tief dehnen.'],
		steps: [
			'Kabel unten, mit dem Rücken zum Turm, Griff in einer Hand hinter dem Kopf.',
			'Ellbogen zeigt nach oben, Hand hinter dem Kopf.',
			'Arm schräg nach oben strecken.',
			'Langsam zurück in die Dehnung. Seite wechseln.'
		],
		feel: 'Trizeps hinten oben.',
		mistakes: [
			{
				wrong: 'Ellbogen fällt zur Seite.',
				fix: 'Ellbogen zeigt nach vorn oben.'
			}
		],
		stop: 'Schmerz hinten im Ellbogen.',
		stress: ['elbow', 'overhead'],
		muscles: ['triceps-long'],
		tag: 'geheimtipp'
	},
	{
		id: 'plate-pinch',
		photo: true,
		idea: 'Zwei glatte Scheiben mit der Glatt-Seite nach außen zwischen Daumen und Fingern halten. Brutal für den Griff.',
		name: 'Scheiben kneifen',
		kind: 'time',
		load: true,
		increment: 1.25,
		equipment: 'Zwei Hantelscheiben',
		short: 'Griffkraft mit den Fingern.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Finger gestreckt.', 'Leicht starten wegen Mittelfinger.'],
		steps: [
			'Zwei gleiche Scheiben aufeinanderlegen, glatte Seiten nach außen.',
			'Mit Daumen auf einer und Fingern auf der anderen Seite greifen.',
			'Anheben und halten.',
			'Kontrolliert absetzen.'
		],
		feel: 'Finger, Unterarm.',
		mistakes: [
			{
				wrong: 'Scheiben rutschen ab.',
				fix: 'Leichtere Scheiben, kürzer halten.'
			}
		],
		stop: 'Schmerz im Mittelfinger.',
		stress: ['grip'],
		muscles: ['grip'],
		tag: 'geheimtipp'
	},
	{
		id: 'stir-the-pot',
		idea: 'Im Unterarmstütz auf einem Gymnastikball die Ellbogen in Kreisen bewegen, als würdest du in einem Topf rühren. Brutal für den ganzen Bauch.',
		name: 'Topf umrühren',
		kind: 'reps',
		load: false,
		equipment: 'Gymnastikball',
		short: 'Unterarmstütz mit Bewegung, sportwissenschaftlich einer der stärksten Bauchreize.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Hüfte bleibt still.', 'Kleine Kreise.'],
		steps: [
			'Unterarme auf einen Gymnastikball, Füße hinten, Körper gerade.',
			'Bauch und Gesäß fest.',
			'Mit den Ellbogen kleine Kreise rühren.',
			'Nach der Hälfte die Richtung wechseln.'
		],
		feel: 'Ganzer Bauch.',
		mistakes: [
			{
				wrong: 'Hüfte hängt durch.',
				fix: 'Füße breiter, Kreise kleiner.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: [],
		muscles: ['abs-upper', 'abs-lower'],
		tag: 'geheimtipp'
	},
	{
		id: 'reverse-hyper',
		photo: true,
		idea: 'Bäuchlings auf einer hohen Bank liegen, die Beine hängen, und die Beine nach hinten oben heben. Stärkt Gesäß und unteren Rücken und entlastet ihn zugleich.',
		name: 'Reverse Hyperextension',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Reverse-Hyper-Maschine oder hohe Bank',
		short: 'Gesäß und unterer Rücken, beliebt zur Rückenpflege.',
		body: {
			feet: 'locker',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Oben Gesäß fest.', 'Nur bis zur Linie.'],
		steps: [
			'Bäuchlings auf eine hohe Bank, Hüfte an der Kante, Beine hängen.',
			'Mit den Händen festhalten.',
			'Beine gestreckt nach hinten oben heben bis zur Linie mit dem Körper.',
			'Langsam ablassen.'
		],
		feel: 'Gesäß, unterer Rücken.',
		mistakes: [
			{
				wrong: 'Ins Hohlkreuz schwingen.',
				fix: 'Nur bis zur Linie, kontrolliert.'
			}
		],
		stop: 'Stechen im Rücken.',
		stress: [],
		muscles: ['glutes', 'lower-back'],
		tag: 'geheimtipp'
	},
	{
		id: 'frog-pump',
		idea: 'Auf dem Rücken die Fußsohlen aneinander, Knie fallen nach außen, und das Becken schnell hochdrücken. Klingt komisch, pumpt das Gesäß wie kaum etwas.',
		name: 'Frog Pump',
		kind: 'reps',
		load: false,
		equipment: 'Matte',
		short: 'Gesäß-Finisher ohne Geräte.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Oben Gesäß fest.', 'Schneller Rhythmus.'],
		steps: [
			'Rückenlage, Fußsohlen aneinander, Knie fallen nach außen.',
			'Füße nah ans Gesäß.',
			'Becken hochdrücken, oben das Gesäß fest anspannen.',
			'Ablegen und sofort wieder hoch.'
		],
		feel: 'Gesäß.',
		mistakes: [
			{
				wrong: 'Hohlkreuz oben.',
				fix: 'Rippen runter, nur das Becken hebt.'
			}
		],
		stop: 'Schmerz in der Leiste.',
		stress: [],
		muscles: ['glutes'],
		tag: 'geheimtipp'
	},
	{
		id: 'b-stance-hip-thrust',
		idea: 'Hip Thrust, bei dem ein Fuß nur noch mit der Ferse leicht unterstützt. Fast einbeinig, aber stabil, jede Seite arbeitet gezielt.',
		name: 'Hip Thrust in B-Stellung',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Bank, Langhantel oder Kurzhantel',
		short: 'Einseitiges Gesäßtraining mit viel Gewicht.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Das Arbeitsbein macht 80 Prozent.', 'Oben 1 s halten.'],
		steps: [
			'Schultern an die Bank, Gewicht auf der Hüfte.',
			'Ein Fuß normal, der andere etwas vor, nur die Ferse am Boden.',
			'Becken über das Arbeitsbein hochdrücken.',
			'Langsam ablassen. Seite wechseln.'
		],
		feel: 'Gesäß, hintere Oberschenkel.',
		mistakes: [
			{
				wrong: 'Becken kippt zur Seite.',
				fix: 'Hüfte bleibt waagerecht.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: [],
		muscles: ['glutes', 'ham-hip'],
		tag: 'geheimtipp'
	},
	{
		id: 'sissy-squat',
		photo: true,
		idea: 'Auf den Zehen stehen und die Knie weit nach vorn schieben, der Körper lehnt sich wie ein Brett nach hinten. Extremer Reiz für die Oberschenkel vorn.',
		name: 'Sissy-Squat',
		kind: 'reps',
		load: false,
		equipment: 'Pfosten zum Festhalten oder Sissy-Bank',
		short: 'Quadrizeps in der Dehnung, ganz ohne Gewicht.',
		body: {
			feet: 'federnd',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'frei'
		},
		focus: ['Hüfte bleibt gestreckt.', 'Nur so tief wie das Knie es mag.'],
		steps: [
			'Neben einen Pfosten stellen und festhalten, auf die Fußballen gehen.',
			'Hüfte gestreckt, Körper gerade.',
			'Knie nach vorn schieben und den Körper nach hinten lehnen.',
			'So tief wie angenehm, dann zurück nach oben.'
		],
		feel: 'Oberschenkel vorn.',
		mistakes: [
			{
				wrong: 'In der Hüfte abknicken.',
				fix: 'Körper bleibt eine Linie von Knie bis Kopf.'
			}
		],
		stop: 'Schmerz im Knie.',
		stress: [],
		muscles: ['quads'],
		tag: 'geheimtipp'
	},
	{
		id: 'heel-elevated-goblet',
		idea: 'Die Fersen stehen auf einer Scheibe, das Gewicht vor der Brust, aufrecht ganz tief. Die Knie wandern weit nach vorn, die Oberschenkel bekommen alles.',
		name: 'Goblet-Kniebeuge mit erhöhten Fersen',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhantel, Keil oder Scheiben',
		short: 'Kniebeuge mit Fokus auf die vorderen Oberschenkel.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'halten'
		},
		focus: ['Aufrecht bleiben.', 'Ganz tief.'],
		steps: [
			'Fersen auf eine Scheibe oder einen Keil, Füße eng.',
			'Hantel vor der Brust.',
			'Aufrecht tief absinken, Knie weit nach vorn.',
			'Hochdrücken.'
		],
		feel: 'Oberschenkel vorn.',
		mistakes: [
			{
				wrong: 'Oberkörper kippt nach vorn.',
				fix: 'Fersen höher, Brust oben.'
			}
		],
		stop: 'Schmerz im Knie.',
		stress: [],
		muscles: ['quads'],
		tag: 'geheimtipp'
	},
	{
		id: 'reverse-nordic',
		idea: 'Aufrecht knien und den geraden Körper langsam nach hinten lehnen. Dehnt und kräftigt die Oberschenkel vorn, schützt die Knie.',
		name: 'Reverse Nordic',
		kind: 'reps',
		load: false,
		equipment: 'Matte',
		short: 'Exzentrisches Quadrizepstraining ohne Geräte.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'frei'
		},
		focus: ['Hüfte gestreckt.', 'Nur so weit wie kontrolliert.'],
		steps: [
			'Aufrecht auf eine weiche Unterlage knien, Füße flach.',
			'Gesäß fest, Körper gerade von Knie bis Kopf.',
			'Langsam nach hinten lehnen.',
			'Mit den Oberschenkeln zurück nach vorn ziehen.'
		],
		feel: 'Oberschenkel vorn.',
		mistakes: [
			{
				wrong: 'In der Hüfte knicken.',
				fix: 'Gesäß fest, gerade bleiben.'
			}
		],
		stop: 'Schmerz im Knie.',
		stress: [],
		muscles: ['quads'],
		tag: 'geheimtipp'
	},
	{
		id: 'sliding-leg-curl',
		idea: 'In der Brücke die Fersen auf einem Handtuch weg- und wieder heranziehen. Beinbeuger-Maschine für zuhause.',
		name: 'Gleitender Beinbeuger',
		kind: 'reps',
		load: false,
		equipment: 'Handtuch auf glattem Boden oder Gleitscheiben',
		short: 'Beinbeuger über das Knie ohne Geräte.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Becken bleibt oben.', 'Langsam wegschieben.'],
		steps: [
			'Rückenlage, Fersen auf einem Handtuch auf glattem Boden.',
			'Becken hochheben in die Brücke.',
			'Fersen langsam wegschieben, bis die Beine fast gestreckt sind.',
			'Fersen wieder heranziehen, Becken bleibt oben.'
		],
		feel: 'Hintere Oberschenkel.',
		mistakes: [
			{
				wrong: 'Becken sinkt ab.',
				fix: 'Gesäß fest.'
			}
		],
		stop: 'Krampf in der Oberschenkelrückseite.',
		stress: [],
		muscles: ['ham-knee', 'glutes'],
		tag: 'geheimtipp'
	},
	{
		id: 'donkey-calf-raise',
		photo: true,
		idea: 'Mit gebeugter Hüfte, Oberkörper nach vorn auf eine Bank gestützt, auf den Zehen hoch und tief runter. Maximale Dehnung der Wade.',
		name: 'Donkey-Wadenheben',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Donkey-Maschine oder Stufe und Bank',
		short: 'Wade in starker Dehnung, Old-School-Geheimtipp.',
		body: {
			feet: 'federnd',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Unten 2 s dehnen.', 'Knie gestreckt.'],
		steps: [
			'Fußballen auf eine Stufe, Oberkörper 90° nach vorn auf eine Bank gestützt.',
			'Knie gestreckt, nicht durchgedrückt.',
			'Ganz hoch auf die Zehen.',
			'Langsam tief absenken, 2 s dehnen.'
		],
		feel: 'Wade.',
		mistakes: [
			{
				wrong: 'Wippen statt ganzer Bewegung.',
				fix: 'Langsam, volle Strecke.'
			}
		],
		stop: 'Schmerz in der Achillessehne.',
		stress: [],
		muscles: ['calves'],
		tag: 'geheimtipp'
	},
	{
		id: 'barbell-bench',
		photo: true,
		idea: 'Auf der Bank liegen und die Langhantel von der Brust nach oben drücken. Die bekannteste Kraftübung für die Brust.',
		name: 'Bankdrücken mit Langhantel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel, Flachbank mit Ablage',
		short: 'Der Klassiker für Brust, Schulter und Trizeps.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'halten'
		},
		focus: ['Schulterblätter zusammen und unten.', 'Stange zur unteren Brust, Ellbogen 45°.'],
		steps: [
			'Unter die Stange legen, Augen unter der Stange, Füße fest am Boden.',
			'Etwas breiter als schulterbreit greifen, Schulterblätter zusammen, kleine Brücke im oberen Rücken.',
			'Stange ausheben und kontrolliert zur unteren Brust senken.',
			'Kraftvoll hochdrücken, leicht Richtung Gesicht.'
		],
		feel: 'Brust, vordere Schulter, Trizeps.',
		mistakes: [
			{
				wrong: 'Ellbogen 90° zur Seite.',
				fix: 'Ellbogen etwa 45° zum Körper.'
			},
			{
				wrong: 'Stange prallt von der Brust.',
				fix: 'Kurz berühren, dann drücken.'
			}
		],
		stop: 'Schmerz in Schulter, Ellbogen oder Handgelenk.',
		stress: ['wrist_ext', 'elbow'],
		muscles: ['chest-mid', 'triceps-lateral'],
		easier: 'db-bench',
		tag: 'klassiker'
	},
	{
		id: 'incline-barbell-bench',
		photo: true,
		idea: 'Wie Bankdrücken, aber auf der schrägen Bank. Die obere Brust macht die meiste Arbeit.',
		name: 'Schrägbankdrücken mit Langhantel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel, Schrägbank mit Ablage',
		short: 'Klassiker für die obere Brust.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'halten'
		},
		focus: ['Bank auf 30–45°.', 'Stange zur oberen Brust.'],
		steps: [
			'Schrägbank auf 30–45°, unter die Stange legen.',
			'Etwas breiter als schulterbreit greifen, Schulterblätter zusammen.',
			'Stange zur oberen Brust unter dem Schlüsselbein senken.',
			'Hochdrücken bis die Arme fast gestreckt sind.'
		],
		feel: 'Obere Brust, vordere Schulter.',
		mistakes: [
			{
				wrong: 'Gesäß hebt von der Bank.',
				fix: 'Füße fest, Gesäß bleibt unten.'
			}
		],
		stop: 'Schmerz in der Schulter.',
		stress: ['wrist_ext'],
		muscles: ['chest-upper', 'delt-front'],
		easier: 'db-incline-press',
		tag: 'klassiker'
	},
	{
		id: 'close-grip-bench',
		photo: true,
		idea: 'Bankdrücken mit schulterbreitem Griff, die Ellbogen streifen den Körper. Der Trizeps übernimmt die Hauptarbeit.',
		name: 'Enges Bankdrücken',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel, Flachbank',
		short: 'Schwere Grundübung für den Trizeps.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'halten'
		},
		focus: ['Griff schulterbreit, nicht enger.', 'Ellbogen eng am Körper.'],
		steps: [
			'Rücklings unter die Stange, schulterbreit greifen.',
			'Schulterblätter zusammen.',
			'Stange zur unteren Brust senken, Ellbogen eng.',
			'Kraftvoll hochdrücken.'
		],
		feel: 'Trizeps, Brust.',
		mistakes: [
			{
				wrong: 'Griff zu eng, Handgelenk knickt.',
				fix: 'Schulterbreit greifen, Handgelenk gerade.'
			}
		],
		stop: 'Schmerz im Handgelenk oder Ellbogen.',
		stress: ['wrist_ext', 'elbow'],
		muscles: ['triceps-lateral', 'chest-mid'],
		tag: 'klassiker'
	},
	{
		id: 'db-fly',
		photo: true,
		idea: 'Auf der Bank die Arme mit leicht gebeugten Ellbogen weit öffnen und wieder über der Brust zusammenführen. Die klassische Brustdehnung mit Gewicht.',
		name: 'Kurzhantel-Fliegende',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln, Flachbank',
		short: 'Brust isoliert mit großer Dehnung.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen leicht gebeugt und fest.', 'Nur so tief wie die Schulter frei ist.'],
		steps: [
			'Rücklings auf die Bank, Hanteln über der Brust, Handflächen zueinander.',
			'Ellbogen leicht beugen.',
			'Arme in einem Bogen seitlich absenken, bis die Brust gedehnt ist.',
			'Im gleichen Bogen zurück über die Brust.'
		],
		feel: 'Brust.',
		mistakes: [
			{
				wrong: 'Zu schwer, es wird ein Drücken.',
				fix: 'Leichter, Ellbogenwinkel bleibt gleich.'
			}
		],
		stop: 'Schmerz vorne in der Schulter.',
		stress: [],
		muscles: ['chest-mid'],
		tag: 'klassiker'
	},
	{
		id: 'barbell-squat',
		photo: true,
		idea: 'Die Langhantel auf dem oberen Rücken und tief in die Hocke. Die Königsübung für Beine und Rumpf.',
		name: 'Kniebeuge mit Langhantel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel, Rack',
		short: 'Der Klassiker für ganze Beine.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'halten'
		},
		focus: ['Bauch fest wie vor einem Schlag.', 'Knie über die Zehen nach außen.'],
		steps: [
			'Stange im Rack auf den oberen Trapez legen, Hände etwas breiter als schulterbreit.',
			'Ausheben, zwei Schritte zurück, Füße schulterbreit, Zehen leicht nach außen.',
			'Einatmen, Bauch fest, Hüfte nach hinten unten, so tief wie der Rücken gerade bleibt.',
			'Über die ganze Fußsohle hochdrücken.'
		],
		feel: 'Oberschenkel, Gesäß, Rumpf.',
		mistakes: [
			{
				wrong: 'Knie fallen nach innen.',
				fix: 'Knie aktiv nach außen.'
			},
			{
				wrong: 'Rücken rundet unten.',
				fix: 'Nur so tief wie gerade.'
			}
		],
		stop: 'Schmerz im Knie oder Rücken.',
		stress: ['spine', 'elbow'],
		muscles: ['quads', 'glutes'],
		easier: 'goblet-squat',
		tag: 'klassiker'
	},
	{
		id: 'front-squat',
		photo: true,
		idea: 'Die Stange liegt vorne auf den Schultern, der Oberkörper bleibt aufrecht. Mehr Oberschenkel vorn, weniger Rücken.',
		name: 'Frontkniebeuge',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel, Rack',
		short: 'Kniebeuge mit Fokus auf die vorderen Oberschenkel.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'halten'
		},
		focus: ['Ellbogen hoch.', 'Aufrecht bleiben.'],
		steps: [
			'Stange vorne auf die Schultern legen, Finger locker unter der Stange oder Arme gekreuzt.',
			'Ellbogen hoch nach vorn.',
			'Aufrecht tief in die Hocke sinken.',
			'Hochdrücken, Ellbogen bleiben oben.'
		],
		feel: 'Oberschenkel vorn, Rumpf.',
		mistakes: [
			{
				wrong: 'Ellbogen sinken, Stange rollt.',
				fix: 'Ellbogen aktiv hoch.'
			}
		],
		stop: 'Schmerz im Handgelenk: Arme gekreuzt halten.',
		stress: ['wrist_ext'],
		muscles: ['quads'],
		tag: 'klassiker'
	},
	{
		id: 'deadlift',
		photo: true,
		idea: 'Die Langhantel vom Boden aufheben, bis du aufrecht stehst. Die Grundübung für die ganze Körperrückseite.',
		name: 'Kreuzheben',
		kind: 'reps',
		load: true,
		increment: 5,
		equipment: 'Langhantel',
		short: 'Der Klassiker für Kraft von Kopf bis Fuß.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'halten'
		},
		focus: ['Rücken gerade, Stange am Körper.', 'Den Boden wegdrücken.'],
		steps: [
			'Füße hüftbreit, Stange über der Fußmitte.',
			'Hüfte nach hinten, greifen knapp außerhalb der Beine, Rücken gerade.',
			'Brust raus, Bauch fest, Stange vom Boden drücken, sie gleitet an den Beinen hoch.',
			'Oben aufrecht stehen, Gesäß fest, kontrolliert absetzen.'
		],
		feel: 'Gesäß, hintere Oberschenkel, Rücken.',
		mistakes: [
			{
				wrong: 'Rücken rundet.',
				fix: 'Weniger Gewicht, Brust raus.'
			},
			{
				wrong: 'Stange weit vor dem Körper.',
				fix: 'Stange schleift an den Beinen.'
			}
		],
		stop: 'Stechen im Rücken.',
		stress: ['spine', 'grip'],
		muscles: ['ham-hip', 'glutes', 'lower-back'],
		easier: 'kb-deadlift',
		tag: 'klassiker'
	},
	{
		id: 'barbell-rdl',
		photo: true,
		idea: 'Aus dem Stand die Hüfte nach hinten schieben, die Stange gleitet bis unter die Knie. Schwere Dehnung der Oberschenkelrückseite.',
		name: 'Rumänisches Kreuzheben mit Langhantel',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel',
		short: 'Langhantel-Variante für Beinbeuger und Gesäß.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'halten'
		},
		focus: ['Knie fast still.', 'Stange am Bein.'],
		steps: [
			'Stange vor den Oberschenkeln halten, Füße hüftbreit.',
			'Knie leicht beugen.',
			'Hüfte nach hinten schieben, Stange gleitet an den Beinen runter.',
			'Bei deutlichem Ziehen hinten zurück nach oben, Gesäß fest.'
		],
		feel: 'Hintere Oberschenkel, Gesäß.',
		mistakes: [
			{
				wrong: 'Rücken rundet.',
				fix: 'Nur so tief wie gerade.'
			}
		],
		stop: 'Stechen im Rücken.',
		stress: ['spine', 'grip'],
		muscles: ['ham-hip', 'glutes'],
		easier: 'db-rdl',
		tag: 'klassiker'
	},
	{
		id: 'good-morning',
		photo: true,
		idea: 'Stange auf dem Rücken und mit geradem Rücken nach vorn verbeugen, wie zum Guten-Morgen-Gruß. Hintere Kette und Rücken.',
		name: 'Good Morning',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel',
		short: 'Klassiker für Beinbeuger und Rückenstrecker.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'halten'
		},
		focus: ['Leichtes Gewicht.', 'Rücken bleibt gerade.'],
		steps: [
			'Leichte Stange auf den oberen Rücken.',
			'Knie leicht gebeugt.',
			'Hüfte nach hinten schieben und den Oberkörper nach vorn neigen.',
			'Bis kurz vor waagerecht, dann aufrichten.'
		],
		feel: 'Hintere Oberschenkel, unterer Rücken.',
		mistakes: [
			{
				wrong: 'Zu schwer.',
				fix: 'Leicht starten, es ist eine Dehnungsübung.'
			}
		],
		stop: 'Stechen im Rücken.',
		stress: ['spine'],
		muscles: ['ham-hip', 'lower-back'],
		tag: 'klassiker'
	},
	{
		id: 'walking-lunge',
		photo: true,
		idea: 'Mit großen Ausfallschritten durch den Raum gehen. Beine, Gesäß und Gleichgewicht zugleich.',
		name: 'Ausfallschritte gehend',
		kind: 'reps',
		load: true,
		increment: 2,
		equipment: 'Kurzhanteln optional',
		short: 'Klassiker für Beine, gut auch ohne Gewicht.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Hinteres Knie fast am Boden.', 'Oberkörper aufrecht.'],
		steps: [
			'Aufrecht stehen, Hanteln seitlich oder ohne Gewicht.',
			'Großer Schritt nach vorn, beide Knie beugen.',
			'Hinteres Knie bis knapp über den Boden.',
			'Mit dem hinteren Bein direkt in den nächsten Schritt.'
		],
		feel: 'Oberschenkel, Gesäß.',
		mistakes: [
			{
				wrong: 'Kleine Schritte, Knie weit vor.',
				fix: 'Größerer Schritt.'
			}
		],
		stop: 'Schmerz im Knie.',
		stress: ['grip'],
		muscles: ['quads', 'glutes'],
		tag: 'klassiker'
	},
	{
		id: 'barbell-row',
		photo: true,
		idea: 'Vorgebeugt die Langhantel zum Bauch ziehen. Der Klassiker für einen breiten, dicken Rücken.',
		name: 'Langhantelrudern vorgebeugt',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel',
		short: 'Schweres Rudern im Stand.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'halten'
		},
		focus: ['Rücken flach, etwa 45°.', 'Stange zum Bauchnabel.'],
		steps: [
			'Stange schulterbreit greifen, Hüfte nach hinten, Oberkörper etwa 45° vorgebeugt.',
			'Rücken gerade, Knie leicht gebeugt.',
			'Stange zum Bauchnabel ziehen, Schulterblätter zusammen.',
			'Kontrolliert ablassen.'
		],
		feel: 'Mittlerer und breiter Rücken.',
		mistakes: [
			{
				wrong: 'Mit dem Oberkörper schwingen.',
				fix: 'Oberkörper bleibt still.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: ['spine', 'grip'],
		muscles: ['mid-back', 'lats'],
		easier: 'chest-supported-row',
		tag: 'klassiker'
	},
	{
		id: 'pullup',
		photo: true,
		idea: 'An der Stange hängen und das Kinn über die Stange ziehen. Der Maßstab für Oberkörperkraft.',
		name: 'Klimmzug',
		kind: 'reps',
		load: false,
		equipment: 'Klimmzugstange',
		short: 'Freier Klimmzug, Ziel aus der Maschinen-Variante.',
		body: {
			feet: 'locker',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Erst Schultern runter, dann ziehen.', 'Unten ganz lang.'],
		steps: [
			'Stange etwas breiter als schulterbreit im Obergriff fassen.',
			'Schultern nach unten ziehen.',
			'Brust zur Stange ziehen, bis das Kinn darüber ist.',
			'Kontrolliert ganz ablassen.'
		],
		feel: 'Breiter Rücken, Bizeps.',
		mistakes: [
			{
				wrong: 'Mit den Beinen schwingen.',
				fix: 'Ruhig hängen, Bauch fest.'
			}
		],
		stop: 'Schmerz im Ellbogen oder Mittelfinger.',
		stress: ['grip', 'elbow'],
		muscles: ['lats', 'biceps'],
		easier: 'assisted-pullup',
		tag: 'klassiker'
	},
	{
		id: 'chin-up',
		photo: true,
		idea: 'Klimmzug mit Handflächen zu dir. Der Bizeps hilft mehr, meist etwas leichter als der normale Klimmzug.',
		name: 'Klimmzug im Untergriff',
		kind: 'reps',
		load: false,
		equipment: 'Klimmzugstange',
		short: 'Klimmzug-Variante mit viel Bizeps.',
		body: {
			feet: 'locker',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Ellbogen zur Hüfte.', 'Unten ganz lang.'],
		steps: [
			'Stange schulterbreit im Untergriff fassen.',
			'Schultern nach unten ziehen.',
			'Kinn über die Stange ziehen.',
			'Langsam ablassen.'
		],
		feel: 'Breiter Rücken, Bizeps.',
		mistakes: [
			{
				wrong: 'Halbe Wiederholungen.',
				fix: 'Ganz runter, ganz hoch.'
			}
		],
		stop: 'Ziehen innen am Ellbogen.',
		stress: ['grip', 'elbow'],
		muscles: ['lats', 'biceps'],
		easier: 'assisted-pullup',
		tag: 'klassiker'
	},
	{
		id: 'overhead-press',
		photo: true,
		idea: 'Die Langhantel im Stehen von den Schultern über den Kopf drücken. Klassiker für starke Schultern und einen stabilen Rumpf.',
		name: 'Schulterdrücken stehend',
		kind: 'reps',
		load: true,
		increment: 2.5,
		equipment: 'Langhantel',
		short: 'Freies Drücken über Kopf.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'hoch',
			hands: 'gerade',
			breath: 'halten'
		},
		focus: ['Gesäß und Bauch fest.', 'Kopf geht nach dem Drücken durch.'],
		steps: [
			'Stange vor dem Hals auf den Schultern, schulterbreit greifen.',
			'Gesäß und Bauch fest.',
			'Stange gerade nach oben drücken, Kopf leicht zurück, dann durch.',
			'Kontrolliert zurück auf die Schultern.'
		],
		feel: 'Schultern, Trizeps, Rumpf.',
		mistakes: [
			{
				wrong: 'Hohlkreuz.',
				fix: 'Gesäß fester, Rippen runter.'
			}
		],
		stop: 'Schmerz in Schulter oder Ellbogen.',
		stress: ['overhead', 'wrist_ext'],
		muscles: ['delt-front', 'triceps-lateral'],
		easier: 'machine-shoulder-press',
		tag: 'klassiker'
	},
	{
		id: 'db-shoulder-press',
		photo: true,
		idea: 'Sitzend zwei Hanteln über den Kopf drücken. Jede Seite arbeitet für sich.',
		name: 'Schulterdrücken mit Kurzhanteln',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhanteln, Bank mit Lehne',
		short: 'Klassisches Schulterdrücken, schonender als mit der Stange.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'hoch',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Rücken an der Lehne.', 'Unten bis Ohrhöhe.'],
		steps: [
			'Aufrecht auf eine Bank mit Lehne, Hanteln auf Schulterhöhe.',
			'Handflächen nach vorn oder leicht zueinander.',
			'Hanteln über den Kopf drücken.',
			'Langsam bis auf Ohrhöhe absenken.'
		],
		feel: 'Schultern, Trizeps.',
		mistakes: [
			{
				wrong: 'Hohlkreuz.',
				fix: 'Rücken an die Lehne.'
			}
		],
		stop: 'Schmerz in der Schulter.',
		stress: ['overhead'],
		muscles: ['delt-front', 'delt-side'],
		tag: 'klassiker'
	},
	{
		id: 'barbell-curl',
		photo: true,
		idea: 'Die Stange im Stehen zu den Schultern beugen. Der bekannteste Bizeps-Klassiker.',
		name: 'Bizeps-Curl mit Langhantel',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Langhantel oder SZ-Stange',
		short: 'Klassiker für den Bizeps. Mit SZ-Stange schonender für den Ellbogen.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Ellbogen am Körper.', 'Kein Schwung.'],
		steps: [
			'Stange schulterbreit im Untergriff, am besten SZ-Stange.',
			'Ellbogen an die Seiten.',
			'Stange zu den Schultern beugen.',
			'In 3 s ablassen.'
		],
		feel: 'Bizeps.',
		mistakes: [
			{
				wrong: 'Mit dem Rücken schwingen.',
				fix: 'Leichter, Oberkörper still.'
			}
		],
		stop: 'Ziehen innen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['biceps'],
		tag: 'klassiker'
	},
	{
		id: 'preacher-curl',
		photo: true,
		idea: 'Die Oberarme liegen auf dem schrägen Polster, du beugst nur die Unterarme. Kein Schummeln möglich.',
		name: 'Scottcurl',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'Scottbank, SZ-Stange',
		short: 'Isolierter Bizeps an der Scottbank.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Unten nicht ganz durchstrecken.', 'Langsam runter.'],
		steps: [
			'An die Scottbank setzen, Achseln am Polster.',
			'SZ-Stange im Untergriff.',
			'Zu den Schultern beugen.',
			'In 3 s fast ganz ablassen.'
		],
		feel: 'Bizeps.',
		mistakes: [
			{
				wrong: 'Unten ruckartig strecken.',
				fix: 'Kurz vor gestreckt umkehren.'
			}
		],
		stop: 'Ziehen innen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['biceps'],
		tag: 'klassiker'
	},
	{
		id: 'concentration-curl',
		photo: true,
		idea: 'Sitzend, Ellbogen am inneren Oberschenkel, eine Hantel hochbeugen. Volle Konzentration auf einen Arm.',
		name: 'Konzentrationscurl',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhantel, Bank',
		short: 'Einseitiger Bizeps-Klassiker.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Oberarm bleibt am Bein.', 'Oben 1 s halten.'],
		steps: [
			'Auf eine Bank setzen, Beine breit.',
			'Ellbogen an die Innenseite des Oberschenkels.',
			'Hantel zur Schulter beugen, 1 s halten.',
			'Langsam ablassen. Seite wechseln.'
		],
		feel: 'Bizeps.',
		mistakes: [
			{
				wrong: 'Oberkörper hilft mit.',
				fix: 'Nur der Unterarm bewegt sich.'
			}
		],
		stop: 'Ziehen am Ellbogen.',
		stress: ['elbow'],
		muscles: ['biceps'],
		tag: 'klassiker'
	},
	{
		id: 'skull-crusher',
		photo: true,
		idea: 'Rücklings die SZ-Stange von oben bis knapp hinter die Stirn senken und strecken. Der Klassiker für den Trizeps.',
		name: 'Stirndrücken',
		kind: 'reps',
		load: true,
		increment: 1.25,
		equipment: 'SZ-Stange, Flachbank',
		short: 'Trizeps mit der SZ-Stange.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Oberarme bleiben still.', 'Leicht starten.'],
		steps: [
			'Rücklings auf die Bank, SZ-Stange eng über der Brust.',
			'Oberarme leicht Richtung Kopf neigen.',
			'Stange bis knapp hinter die Stirn senken, nur die Ellbogen beugen.',
			'Zurück nach oben strecken.'
		],
		feel: 'Trizeps.',
		mistakes: [
			{
				wrong: 'Ellbogen gehen auseinander.',
				fix: 'Ellbogen zeigen nach oben.'
			}
		],
		stop: 'Schmerz im Ellbogen.',
		stress: ['elbow'],
		muscles: ['triceps-long', 'triceps-lateral'],
		tag: 'klassiker'
	},
	{
		id: 'bench-dips',
		photo: true,
		idea: 'Hände hinter dir auf einer Bank, Beine vorn, und den Körper absenken. Trizeps ohne Geräte.',
		name: 'Dips an der Bank',
		kind: 'reps',
		load: false,
		equipment: 'Bank oder Stuhl',
		short: 'Klassiker für zuhause. Schulter beachten.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'kraft'
		},
		focus: ['Rücken nah an der Bank.', 'Nur bis Oberarm waagerecht.'],
		steps: [
			'Hände schulterbreit hinter dir auf eine Bank, Finger nach vorn.',
			'Beine vor dir, Knie gebeugt (leichter) oder gestreckt.',
			'Langsam absinken, bis die Oberarme waagerecht sind.',
			'Hochdrücken.'
		],
		feel: 'Trizeps.',
		mistakes: [
			{
				wrong: 'Zu tief, Schulter zieht.',
				fix: 'Nur bis Oberarm waagerecht.'
			}
		],
		stop: 'Schmerz vorne in der Schulter oder im Handgelenk.',
		stress: ['wrist_ext', 'elbow'],
		muscles: ['triceps-lateral'],
		tag: 'klassiker'
	},
	{
		id: 'db-wrist-curl',
		photo: true,
		idea: 'Unterarm auf der Bank, nur das Handgelenk beugt die Hantel nach oben. Der klassische Unterarm-Aufbau.',
		name: 'Handgelenk-Curls',
		kind: 'reps',
		load: true,
		increment: 1,
		equipment: 'Kurzhantel, Bank',
		short: 'Unterarmbeuger, wichtig für Griff und Ellbogen.',
		body: {
			feet: 'verwurzelt',
			core: 'aktiv',
			shoulders: 'locker',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Leichtes Gewicht.', 'Volle Bewegung.'],
		steps: [
			'Unterarm auf die Bank oder den Oberschenkel, Handfläche nach oben, Hand über der Kante.',
			'Hantel locker in den Fingern.',
			'Handgelenk nach oben beugen.',
			'Langsam absenken.'
		],
		feel: 'Unterarm innen.',
		mistakes: [
			{
				wrong: 'Unterarm hebt mit ab.',
				fix: 'Unterarm bleibt liegen.'
			}
		],
		stop: 'Schmerz im Handgelenk.',
		stress: [],
		muscles: ['wrist', 'grip'],
		tag: 'klassiker'
	},
	{
		id: 'plank',
		photo: true,
		idea: 'Auf den Unterarmen stützen, Körper gerade wie ein Brett. Der Klassiker für einen stabilen Rumpf.',
		name: 'Unterarmstütz',
		kind: 'time',
		load: false,
		equipment: 'Matte',
		short: 'Statische Bauchspannung, schont das Handgelenk.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'locker',
			breath: 'frei'
		},
		focus: ['Gesäß fest, Rippen runter.', 'Lieber kürzer und perfekt.'],
		steps: [
			'Unterarme unter die Schultern, Hände locker.',
			'Beine gestreckt nach hinten, Zehen aufgestellt.',
			'Körper gerade von Kopf bis Ferse, Gesäß und Bauch fest.',
			'Halten und ruhig atmen.'
		],
		feel: 'Ganzer Bauch.',
		mistakes: [
			{
				wrong: 'Hüfte hängt durch.',
				fix: 'Gesäß fester oder auf die Knie.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: [],
		muscles: ['abs-upper', 'abs-lower'],
		tag: 'klassiker'
	},
	{
		id: 'hanging-leg-raise',
		photo: true,
		idea: 'An der Stange hängen und die gestreckten Beine nach oben heben. Härter als Knieheben, der untere Bauch brennt.',
		name: 'Hängendes Beinheben',
		kind: 'reps',
		load: false,
		equipment: 'Klimmzugstange',
		short: 'Klassiker für den unteren Bauch.',
		body: {
			feet: 'locker',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'haken',
			breath: 'kraft'
		},
		focus: ['Becken einrollen.', 'Nicht schwingen.'],
		steps: [
			'An die Stange hängen, Schultern aktiv.',
			'Beine gestreckt, Bauch fest.',
			'Beine bis mindestens waagerecht heben, Becken rollt ein.',
			'Langsam ablassen.'
		],
		feel: 'Unterer Bauch, Hüftbeuger.',
		mistakes: [
			{
				wrong: 'Schwingen.',
				fix: 'Langsam, unten kurz stoppen.'
			}
		],
		stop: 'Schmerz im Mittelfinger: Schlaufen nutzen.',
		stress: ['grip'],
		muscles: ['abs-lower'],
		easier: 'hanging-knee-raise',
		tag: 'klassiker'
	},
	{
		id: 'lying-leg-raise',
		photo: true,
		idea: 'Auf dem Rücken die gestreckten Beine heben und langsam senken. Unterer Bauch ohne Geräte.',
		name: 'Beinheben liegend',
		kind: 'reps',
		load: false,
		equipment: 'Matte oder Bank',
		short: 'Klassiker für den unteren Bauch.',
		body: {
			feet: 'locker',
			core: 'fest',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Unterer Rücken bleibt am Boden.', 'Langsam runter.'],
		steps: [
			'Auf den Rücken legen, Hände unter den Po oder seitlich.',
			'Beine gestreckt.',
			'Beine bis senkrecht heben.',
			'In 3 s absenken, bis knapp über den Boden.'
		],
		feel: 'Unterer Bauch.',
		mistakes: [
			{
				wrong: 'Rücken hebt ab.',
				fix: 'Knie leicht beugen oder kürzerer Weg.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: [],
		muscles: ['abs-lower'],
		tag: 'klassiker'
	},
	{
		id: 'russian-twist',
		photo: true,
		idea: 'Im Sitzen zurückgelehnt den Oberkörper von Seite zu Seite drehen. Klassiker für den seitlichen Bauch.',
		name: 'Russian Twist',
		kind: 'reps',
		load: false,
		equipment: 'Matte, Scheibe optional',
		short: 'Drehung für die seitlichen Bauchmuskeln.',
		body: {
			feet: 'verwurzelt',
			core: 'fest',
			shoulders: 'gesetzt',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Die Brust dreht, nicht nur die Arme.', 'Rücken gerade.'],
		steps: [
			'Hinsetzen, Knie gebeugt, Oberkörper leicht zurücklehnen.',
			'Hände vor der Brust, optional mit Scheibe.',
			'Oberkörper nach rechts drehen, dann nach links.',
			'Füße am Boden (leichter) oder angehoben (schwer).'
		],
		feel: 'Seitlicher Bauch.',
		mistakes: [
			{
				wrong: 'Rund im Rücken.',
				fix: 'Brust raus, weniger weit zurücklehnen.'
			}
		],
		stop: 'Schmerz im unteren Rücken.',
		stress: ['spine'],
		muscles: ['obliques'],
		tag: 'klassiker'
	},
	{
		id: 'mountain-climber',
		photo: true,
		idea: 'In der Liegestützposition abwechselnd die Knie zur Brust ziehen wie beim Klettern. Bauch und Puls.',
		name: 'Bergsteiger',
		kind: 'time',
		load: false,
		equipment: 'Keine',
		short: 'Klassiker für Rumpf und Kondition.',
		body: {
			feet: 'federnd',
			core: 'fest',
			shoulders: 'weit',
			hands: 'gerade',
			breath: 'frei'
		},
		focus: ['Hüfte bleibt unten.', 'Hände unter den Schultern.'],
		steps: [
			'Liegestützposition, Hände unter den Schultern, am besten auf Fäusten.',
			'Ein Knie zur Brust ziehen.',
			'Schnell wechseln, als würdest du laufen.',
			'Gleichmäßiger Rhythmus bis die Zeit um ist.'
		],
		feel: 'Bauch, Hüftbeuger, Puls.',
		mistakes: [
			{
				wrong: 'Po hoch in der Luft.',
				fix: 'Hüfte runter, Körper gerade.'
			}
		],
		stop: 'Schmerz im Handgelenk: auf Fäusten.',
		stress: ['wrist_ext'],
		muscles: ['abs-lower', 'quads'],
		tag: 'klassiker'
	},
	{
		id: 'box-jump',
		photo: true,
		idea: 'Aus dem Stand explosiv auf eine Box springen und weich landen. Schnellkraft wie beim Sprint.',
		name: 'Box Jump',
		kind: 'reps',
		load: false,
		equipment: 'Stabile Box',
		short: 'Klassiker für Sprungkraft.',
		body: {
			feet: 'federnd',
			core: 'fest',
			shoulders: 'locker',
			hands: 'locker',
			breath: 'kraft'
		},
		focus: ['Weich und leise landen.', 'Runter steigen, nicht springen.'],
		steps: [
			'Vor eine stabile Box stellen, Füße hüftbreit.',
			'Arme nach hinten, kurz in die Knie.',
			'Explosiv abspringen, Arme schwingen nach vorn.',
			'Weich auf der Box landen, aufrichten, herunter steigen.'
		],
		feel: 'Oberschenkel, Gesäß, Waden.',
		mistakes: [
			{
				wrong: 'Box zu hoch.',
				fix: 'Niedrig starten, die Landung zählt.'
			}
		],
		stop: 'Schmerz im Knie oder Sprunggelenk.',
		stress: ['impact'],
		muscles: ['quads', 'glutes'],
		tag: 'klassiker'
	}
];
