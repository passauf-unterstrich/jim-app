// Client-side state. The phone is the source of truth while training: every
// write lands locally first (works in a basement gym without signal) and is
// pushed to Supabase from an outbox. Realtime keeps chat changes coming in.
import type { RealtimeChannel, Session } from '@supabase/supabase-js';
import { Exercise, Plan, type ExerciseT, type PainT, type PlanT } from '#shared/schema.ts';
import { library, startPlan } from './library.ts';
import { supabase } from './supabase.ts';
import { notify } from './toast.svelte.ts';

export type PlanVersion = {
	id: string;
	plan: unknown;
	author: 'start' | 'app' | 'chat';
	reason: string;
	created_at: string;
};
export type SessionRow = {
	id: string;
	workout_id: string;
	title: string;
	plan_version: string | null;
	started_at: string;
	finished_at: string | null;
	feeling: 'frisch' | 'normal' | 'platt' | null;
	pain_before: PainT;
	pain_after: PainT;
	effort: number | null;
	note: string;
	source: 'app' | 'chat';
};
export type SetRow = {
	id: string;
	session_id: string;
	block: number;
	round: number;
	exercise: string;
	reps: number | null;
	seconds: number | null;
	weight: number | null;
	note: string;
	created_at: string;
};
export type RoundRow = {
	id: string;
	session_id: string;
	block: number;
	round: number;
	round_s: number;
	finished_s: number | null;
	created_at: string;
};
export type CheckinRow = { id: string; day: string; kind: string; pain: PainT; note: string };
export type AwayRow = { id: string; starts_on: string; ends_on: string; title: string; note: string };
export type MeasurementRow = {
	id: string;
	taken_on: string;
	test: string;
	value: number;
	unit: string;
	note: string;
};
export type Profile = { body: string; injuries: string; goals: string; equipment: string };

type Table =
	| 'plan_versions'
	| 'custom_exercises'
	| 'sessions'
	| 'set_logs'
	| 'round_logs'
	| 'checkins'
	| 'away_periods'
	| 'measurements'
	| 'profiles';

type Op = { table: Table; row: Record<string, unknown>; conflict: string; del?: boolean };

const CONFLICT: Partial<Record<Table, string>> = { checkins: 'user_id,day,kind', profiles: 'user_id' };
const CACHE = 'jim.cache.v1';
const OUTBOX = 'jim.outbox.v1';
const LOCAL = 'jim.local';

const read = <T>(key: string, fallback: T): T => {
	try {
		const raw = localStorage.getItem(key);
		return raw ? (JSON.parse(raw) as T) : fallback;
	} catch {
		return fallback;
	}
};
const save = (key: string, value: unknown) => {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Storage full or blocked: the in-memory state still works for this visit.
	}
};

export const uuid = () => crypto.randomUUID();
export const todayISO = () => {
	// eslint-disable-next-line svelte/prefer-svelte-reactivity -- plain value, not reactive state
	const d = new Date();
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

class Training {
	session = $state<Session | null>(null);
	/** Local mode: no account, everything stays on this device. */
	local = $state(false);
	ready = $state(false);
	loaded = $state(false);
	online = $state(true);
	pending = $state(0);

	versions = $state<PlanVersion[]>([]);
	custom = $state<{ id: string; data: unknown }[]>([]);
	sessions = $state<SessionRow[]>([]);
	sets = $state<SetRow[]>([]);
	rounds = $state<RoundRow[]>([]);
	checkins = $state<CheckinRow[]>([]);
	away = $state<AwayRow[]>([]);
	measurements = $state<MeasurementRow[]>([]);
	profile = $state<Profile>({ body: '', injuries: '', goals: '', equipment: '' });

	#outbox: Op[] = [];
	#channel: RealtimeChannel | null = null;
	#timers = new Map<Table, ReturnType<typeof setTimeout>>();
	#flushing = false;

	/** Active plan: newest valid version, else the built-in starting plan. */
	plan: PlanT = $derived.by(() => {
		for (const v of this.versions) {
			const p = Plan.safeParse(v.plan);
			if (p.success) return p.data;
		}
		return startPlan;
	});
	planVersionId = $derived(this.versions[0]?.id ?? null);

	/** Built-in library plus anything the chat added. */
	lib: Map<string, ExerciseT> = $derived.by(() => {
		// eslint-disable-next-line svelte/prefer-svelte-reactivity -- rebuilt as a whole by $derived
		const m = new Map(library);
		for (const c of this.custom) {
			const p = Exercise.safeParse(c.data);
			if (p.success) m.set(c.id, p.data);
		}
		return m;
	});

	// ------------------------------------------------------------ lifecycle
	async start() {
		this.#outbox = read<Op[]>(OUTBOX, []);
		this.pending = this.#outbox.length;
		this.online = navigator.onLine;
		addEventListener('online', () => ((this.online = true), void this.flush()));
		addEventListener('offline', () => (this.online = false));
		document.addEventListener('visibilitychange', () => {
			if (document.visibilityState === 'visible') void this.flush();
		});

		if (read(LOCAL, false)) {
			this.local = true;
			this.#restore();
			this.ready = this.loaded = true;
			return;
		}
		const { data } = await supabase.auth.getSession();
		this.#setSession(data.session);
		this.ready = true;
		supabase.auth.onAuthStateChange((_e, session) => {
			if (session?.user.id !== this.session?.user.id) this.#setSession(session);
			else this.session = session;
		});
	}

	useLocally() {
		save(LOCAL, true);
		this.local = true;
		this.#restore();
		this.loaded = true;
	}

	#restore() {
		const c = read<Partial<Training>>(CACHE, {});
		this.versions = c.versions ?? [];
		this.custom = c.custom ?? [];
		this.sessions = c.sessions ?? [];
		this.sets = c.sets ?? [];
		this.rounds = c.rounds ?? [];
		this.checkins = c.checkins ?? [];
		this.away = c.away ?? [];
		this.measurements = c.measurements ?? [];
		if (c.profile) this.profile = c.profile;
	}

	#persist() {
		save(CACHE, {
			versions: this.versions.slice(0, 30),
			custom: this.custom,
			sessions: this.sessions,
			sets: this.sets,
			rounds: this.rounds,
			checkins: this.checkins,
			away: this.away,
			measurements: this.measurements,
			profile: this.profile
		});
	}

	#setSession(session: Session | null) {
		this.session = session;
		this.#channel?.unsubscribe();
		this.#channel = null;
		this.loaded = false;
		if (!session) return;
		this.#restore();
		if (this.sessions.length || this.versions.length) this.loaded = true;
		void this.#loadAll(session.user.id);
	}

	async #loadAll(userId: string) {
		try {
			await this.flush();
			await Promise.all(TABLES.map((t) => this.#load(t)));
		} catch (e) {
			if (!this.loaded) notify(e instanceof Error ? e.message : 'Laden fehlgeschlagen', 'error');
		}
		this.loaded = true;
		this.#channel = supabase.channel(`jim-${userId}`);
		for (const table of TABLES) {
			this.#channel.on(
				'postgres_changes',
				{ event: '*', schema: 'jim', table, filter: `user_id=eq.${userId}` },
				() => this.#reloadSoon(table)
			);
		}
		this.#channel.subscribe();
	}

	#reloadSoon(table: Table) {
		clearTimeout(this.#timers.get(table));
		this.#timers.set(
			table,
			setTimeout(() => this.#load(table).catch(() => {}), 250)
		);
	}

	async #load(table: Table) {
		const since = new Date(Date.now() - 120 * 864e5).toISOString();
		const q = supabase.from(table);
		const rows = (r: { data: unknown; error: { message: string } | null }) => {
			if (r.error) throw new Error(r.error.message);
			return (r.data ?? []) as never[];
		};
		switch (table) {
			case 'plan_versions':
				this.versions = rows(await q.select('*').order('created_at', { ascending: false }).limit(30));
				break;
			case 'custom_exercises':
				this.custom = rows(await q.select('id, data'));
				break;
			case 'sessions':
				this.sessions = rows(
					await q.select('*').gte('started_at', since).order('started_at', { ascending: false })
				);
				break;
			case 'set_logs':
				this.sets = (rows(await q.select('*').gte('created_at', since).order('created_at')) as SetRow[]).map(
					(s) => ({ ...s, weight: s.weight == null ? null : Number(s.weight) })
				);
				break;
			case 'round_logs':
				this.rounds = rows(await q.select('*').gte('created_at', since).order('created_at'));
				break;
			case 'checkins':
				this.checkins = rows(await q.select('id, day, kind, pain, note').gte('day', since.slice(0, 10)));
				break;
			case 'away_periods':
				this.away = rows(await q.select('id, starts_on, ends_on, title, note').order('starts_on'));
				break;
			case 'measurements':
				this.measurements = (
					rows(await q.select('*').order('taken_on', { ascending: false }).limit(300)) as MeasurementRow[]
				).map((m) => ({ ...m, value: Number(m.value) }));
				break;
			case 'profiles': {
				const r = await q.select('body, injuries, goals, equipment').maybeSingle();
				if (r.error) throw new Error(r.error.message);
				if (r.data) this.profile = r.data as Profile;
				break;
			}
		}
		// Rows still waiting in the outbox win over what the server knows.
		for (const op of this.#outbox) if (op.table === table) this.#apply(op);
		this.#persist();
	}

	// ------------------------------------------------------------ writes
	/** Saves a row locally right away and queues it for the server. */
	put(table: Table, row: Record<string, unknown>) {
		const op: Op = { table, row, conflict: CONFLICT[table] ?? 'id' };
		// Send the whole merged row: an upsert must be a valid insert too.
		op.row = this.#apply(op) ?? row;
		this.#persist();
		if (this.local) return;
		this.#outbox = this.#outbox.filter(
			(o) => !(o.table === table && !o.del && sameRow(o.row, op.row, table))
		);
		this.#outbox.push(op);
		this.#saveOutbox();
		void this.flush();
	}

	remove(table: Table, id: string) {
		const op: Op = { table, row: { id }, conflict: 'id', del: true };
		this.#apply(op);
		this.#persist();
		if (this.local) return;
		this.#outbox.push(op);
		this.#saveOutbox();
		void this.flush();
	}

	#apply(op: Op): Record<string, unknown> | undefined {
		const key = TABLE_KEY[op.table];
		if (!key) {
			if (op.table === 'profiles') this.profile = { ...this.profile, ...(op.row as Partial<Profile>) };
			return { ...this.profile };
		}
		const list = this[key] as Record<string, unknown>[];
		const match = (r: Record<string, unknown>) => sameRow(r, op.row, op.table);
		const rest = list.filter((r) => !match(r));
		const merged = { ...list.find(match), ...op.row };
		const next = op.del ? rest : [...rest, merged];
		if (op.table === 'plan_versions' || op.table === 'sessions') {
			next.sort((a, b) =>
				String(b.created_at ?? b.started_at ?? '').localeCompare(String(a.created_at ?? a.started_at ?? ''))
			);
		}
		(this[key] as unknown) = next;
		return merged;
	}

	#saveOutbox() {
		save(OUTBOX, this.#outbox);
		this.pending = this.#outbox.length;
	}

	async flush() {
		if (this.local || !this.session || this.#flushing || !this.#outbox.length) return;
		this.#flushing = true;
		try {
			while (this.#outbox.length) {
				const op = this.#outbox[0];
				const res = op.del
					? await supabase
							.from(op.table)
							.delete()
							.eq('id', op.row.id as string)
					: await supabase.from(op.table).upsert(op.row, { onConflict: op.conflict });
				if (res.error) {
					// Only a row the database rejects as invalid (Postgres class 22/23) is
					// dropped. Anything else (offline, expired login, server not ready)
					// keeps the queue, so nothing typed in the gym is ever lost.
					const invalid = /^2[23]/.test(res.error.code ?? '');
					if (!invalid) break;
					notify(`Nicht gespeichert: ${res.error.message}`, 'error');
				}
				this.#outbox.shift();
				this.#saveOutbox();
			}
		} catch {
			// Offline; the outbox stays and is retried on the next online event.
		} finally {
			this.#flushing = false;
		}
	}

	// ------------------------------------------------------------ helpers
	checkin(day: string, kind: string) {
		return this.checkins.find((c) => c.day === day && c.kind === kind);
	}

	setsOf(sessionId: string) {
		return this.sets.filter((s) => s.session_id === sessionId);
	}

	/** Sets of this exercise from the most recent session that had it. */
	lastSets(exercise: string): SetRow[] {
		const all = this.sets.filter((s) => s.exercise === exercise);
		if (!all.length) return [];
		const last = all.reduce((a, b) => (a.created_at > b.created_at ? a : b));
		return all.filter((s) => s.session_id === last.session_id);
	}

	savePlan(plan: PlanT, reason: string) {
		this.put('plan_versions', {
			id: uuid(),
			plan,
			author: 'app',
			reason,
			created_at: new Date().toISOString()
		});
	}

	async signOut() {
		save(LOCAL, false);
		this.local = false;
		await supabase.auth.signOut();
		localStorage.removeItem(CACHE);
		localStorage.removeItem(OUTBOX);
		this.#outbox = [];
		this.pending = 0;
		this.versions = [];
		this.sessions = [];
		this.sets = [];
		this.rounds = [];
		this.checkins = [];
	}
}

function sameRow(a: Record<string, unknown>, b: Record<string, unknown>, table: Table) {
	return table === 'checkins' ? a.day === b.day && a.kind === b.kind : a.id === b.id;
}

const TABLES: Table[] = [
	'plan_versions',
	'custom_exercises',
	'sessions',
	'set_logs',
	'round_logs',
	'checkins',
	'away_periods',
	'measurements',
	'profiles'
];

const TABLE_KEY: Partial<Record<Table, keyof Training>> = {
	plan_versions: 'versions',
	custom_exercises: 'custom',
	sessions: 'sessions',
	set_logs: 'sets',
	round_logs: 'rounds',
	checkins: 'checkins',
	away_periods: 'away',
	measurements: 'measurements'
};

export const training = new Training();
