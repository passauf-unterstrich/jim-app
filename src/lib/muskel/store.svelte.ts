// Muskel's own data: the workout in progress and the history. Lives in the
// separate "muskel" schema of the shared Supabase project and in the browser,
// so a workout survives a lost connection. Never touches Jim's tables.
import { createClient, type Session } from '@supabase/supabase-js';
import { PUBLIC_SUPABASE_KEY, PUBLIC_SUPABASE_URL } from '$app/env/public';
import type { ExerciseT } from '#shared/schema.ts';
import { library } from '#lib/library.ts';
import { t } from '#lib/i18n.svelte.ts';
import { defaultReps } from './generator.ts';

export type SetEntry = { reps?: number; seconds?: number; weight?: number; done: boolean };
export type Item = { key: string; exercise: string; group?: string; sets: SetEntry[] };
export type Workout = { id: string; title: string; started_at: string; finished_at?: string; items: Item[] };

const configured = !PUBLIC_SUPABASE_URL.includes('not-configured');
const db = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_KEY, {
	db: { schema: 'muskel' },
	auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' }
});

const read = <T>(k: string, f: T): T => {
	try {
		const v = localStorage.getItem(k);
		return v ? (JSON.parse(v) as T) : f;
	} catch {
		return f;
	}
};
const write = (k: string, v: unknown) => {
	try {
		localStorage.setItem(k, JSON.stringify(v));
	} catch {
		// storage full or blocked: memory still works
	}
};
const uid = () => crypto.randomUUID();

class Muskel {
	configured = configured;
	session = $state<Session | null>(null);
	ready = $state(false);
	current = $state<Workout | null>(null);
	history = $state<Workout[]>([]);
	unsynced = $state<string[]>([]);
	error = $state('');

	async start() {
		this.current = read('muskel.current', null);
		this.history = read('muskel.history', []);
		this.unsynced = read('muskel.unsynced', []);
		if (!configured) {
			this.ready = true;
			return;
		}
		const { data } = await db.auth.getSession();
		this.session = data.session;
		this.ready = true;
		db.auth.onAuthStateChange((_e, s) => {
			const changed = s?.user.id !== this.session?.user.id;
			this.session = s;
			if (changed && s) void this.load();
		});
		if (this.session) void this.load();
		addEventListener('online', () => void this.sync());
	}

	async signIn(email: string, password: string) {
		this.error = '';
		const { error } = await db.auth.signInWithPassword({ email, password });
		if (error)
			this.error = t(
				'Anmeldung fehlgeschlagen. Prüfe E-Mail und Passwort.',
				'Sign-in failed. Check e-mail and password.'
			);
	}

	/** Open sign-up. Returns true when the account still needs its e-mail confirmed. */
	async signUp(email: string, password: string): Promise<boolean> {
		this.error = '';
		const { data, error } = await db.auth.signUp({
			email,
			password,
			options: { emailRedirectTo: location.origin + location.pathname }
		});
		if (error) {
			this.error = signUpError(error.code, error.message);
			return false;
		}
		return !data.session;
	}

	async signOut() {
		await db.auth.signOut();
		this.session = null;
	}

	/** Server history wins for synced workouts; unsynced local ones stay on top. */
	async load() {
		const { data, error } = await db
			.from('workouts')
			.select('id, title, started_at, finished_at, data')
			.order('started_at', { ascending: false })
			.limit(200);
		if (error) return;
		const server = (data ?? []).map((r) => ({ ...(r.data as Workout), id: r.id, title: r.title }));
		const pending = this.history.filter((w) => this.unsynced.includes(w.id));
		this.history = [...pending, ...server.filter((w) => !this.unsynced.includes(w.id))];
		write('muskel.history', this.history);
		void this.sync();
	}

	async sync() {
		if (!configured || !this.session || !this.unsynced.length) return;
		for (const id of [...this.unsynced]) {
			const w = this.history.find((h) => h.id === id);
			if (!w) continue;
			const { error } = await db.from('workouts').upsert({
				id: w.id,
				title: w.title,
				started_at: w.started_at,
				finished_at: w.finished_at,
				data: w
			});
			if (error) return;
			this.unsynced = this.unsynced.filter((x) => x !== id);
			write('muskel.unsynced', this.unsynced);
		}
	}

	// ------------------------------------------------------------ current workout
	#save() {
		write('muskel.current', this.current);
	}

	itemFor(e: ExerciseT, setCount = 3): Item {
		const last = this.lastSets(e.id);
		const base = defaultReps(e);
		const sets: SetEntry[] = Array.from({ length: setCount }, (_, i) => {
			const prev = last?.[i] ?? last?.[last.length - 1];
			return {
				reps: prev?.reps ?? base.reps,
				seconds: prev?.seconds ?? base.seconds,
				weight: this.suggestWeight(e) ?? prev?.weight,
				done: false
			};
		});
		return { key: uid(), exercise: e.id, sets };
	}

	create(title: string, exercises: ExerciseT[]) {
		this.current = {
			id: uid(),
			title,
			started_at: new Date().toISOString(),
			items: exercises.map((e) => this.itemFor(e))
		};
		this.#save();
	}

	touch() {
		this.#save();
	}

	add(e: ExerciseT) {
		if (!this.current) this.create('Workout', []);
		this.current!.items.push(this.itemFor(e));
		this.#save();
	}

	replace(index: number, e: ExerciseT) {
		if (!this.current) return;
		const old = this.current.items[index];
		this.current.items[index] = { ...this.itemFor(e, old.sets.length), group: old.group };
		this.#save();
	}

	remove(index: number) {
		if (!this.current) return;
		this.current.items.splice(index, 1);
		this.#tidyGroups();
		this.#save();
	}

	move(index: number, by: -1 | 1) {
		const items = this.current?.items;
		if (!items) return;
		const j = index + by;
		if (j < 0 || j >= items.length) return;
		[items[index], items[j]] = [items[j], items[index]];
		this.#tidyGroups();
		this.#save();
	}

	/** Link item i with the next one into a superset, or unlink them. */
	toggleSuperset(i: number) {
		const items = this.current?.items;
		if (!items || i + 1 >= items.length) return;
		const a = items[i];
		const b = items[i + 1];
		if (a.group && a.group === b.group) {
			b.group = undefined;
		} else {
			const g = a.group ?? uid();
			a.group = g;
			b.group = g;
		}
		this.#tidyGroups();
		this.#save();
	}

	/** A group must be consecutive and have at least two members. */
	#tidyGroups() {
		const items = this.current?.items ?? [];
		items.forEach((it, i) => {
			if (!it.group) return;
			const linked = items[i - 1]?.group === it.group || items[i + 1]?.group === it.group;
			if (!linked) it.group = undefined;
		});
	}

	setCount(index: number, n: number) {
		const item = this.current?.items[index];
		if (!item) return;
		const count = Math.max(1, Math.min(10, n));
		while (item.sets.length < count) item.sets.push({ ...item.sets[item.sets.length - 1], done: false });
		item.sets.length = count;
		this.#save();
	}

	finish() {
		if (!this.current) return;
		const w = { ...$state.snapshot(this.current), finished_at: new Date().toISOString() } as Workout;
		w.items = w.items.filter((i) => i.sets.some((s) => s.done));
		if (w.items.length) {
			this.history = [w, ...this.history];
			this.unsynced = [...this.unsynced, w.id];
			write('muskel.history', this.history);
			write('muskel.unsynced', this.unsynced);
			void this.sync();
		}
		this.current = null;
		this.#save();
	}

	discard() {
		this.current = null;
		this.#save();
	}

	// ------------------------------------------------------------ history
	lastSets(exercise: string): SetEntry[] | null {
		for (const w of this.history) {
			const it = w.items.find((i) => i.exercise === exercise);
			if (it) return it.sets.filter((s) => s.done);
		}
		return null;
	}

	/** One step up when every set last time reached its target reps. */
	suggestWeight(e: ExerciseT): number | undefined {
		const last = this.lastSets(e.id);
		if (!last?.length) return undefined;
		const w = Math.max(...last.map((s) => s.weight ?? 0));
		if (!e.load || !w) return w || undefined;
		const target = defaultReps(e).reps ?? 0;
		const allGood = last.every((s) => (s.reps ?? 0) >= target);
		return allGood && e.increment ? w + e.increment : w;
	}

	stepUp(e: ExerciseT): boolean {
		const last = this.lastSets(e.id);
		if (!last?.length || !e.load) return false;
		const w = Math.max(...last.map((s) => s.weight ?? 0));
		return (this.suggestWeight(e) ?? 0) > w;
	}
}

export const muskel = new Muskel();
export const exerciseOf = (id: string) => library.get(id);

/** The real reason in plain words; unknown errors keep Supabase's own text. */
function signUpError(code: string | undefined, message: string): string {
	switch (code) {
		case 'signup_disabled':
			return t(
				'Neue Konten sind gerade noch geschlossen. Versuch es später nochmal.',
				'New accounts are closed right now. Try again later.'
			);
		case 'user_already_exists':
		case 'email_exists':
			return t(
				'Diese E-Mail hat schon ein Konto. Melde dich an.',
				'This e-mail already has an account. Sign in.'
			);
		case 'weak_password':
			return t(
				'Das Passwort ist zu schwach, mindestens 8 Zeichen.',
				'Password too weak, at least 8 characters.'
			);
		case 'email_address_invalid':
			return t('Diese E-Mail-Adresse wird nicht angenommen.', 'This e-mail address is not accepted.');
		case 'over_email_send_rate_limit':
		case 'over_request_rate_limit':
			return t(
				'Gerade zu viele Anmeldungen. Versuch es in einer Stunde nochmal.',
				'Too many sign-ups right now. Try again in an hour.'
			);
	}
	return `${t('Konto konnte nicht angelegt werden', 'Could not create the account')}: ${message}`;
}
