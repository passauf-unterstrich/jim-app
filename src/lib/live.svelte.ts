// The workout or routine that is running right now. Survives a reload or a
// locked phone: everything is kept in localStorage until it is finished.
import type { BlockT, ItemT, PainT, WorkoutT } from '#shared/schema.ts';
import { suggestWeight } from '#shared/logic.ts';
import { ding, done as doneTone, go, keepAwake, tick } from './sound.ts';
import { training, uuid } from './training.svelte.ts';

export type Step =
	| { type: 'item'; b: number; r: number; i: number; item: ItemT; block: BlockT; last: boolean }
	| { type: 'rest'; b: number; r: number; seconds: number; block: BlockT }
	| { type: 'round'; b: number; r: number; block: BlockT };

export type Entry = { id?: string; reps?: number; weight?: number; seconds?: number; skipped?: boolean };

type State = {
	id: string;
	kind: 'workout' | 'routine';
	/** Routine id, for the daily check mark. */
	ref?: string;
	workout: WorkoutT;
	startedAt: number;
	stage: 'check' | 'run' | 'finish';
	step: number;
	/** When the current timed step (item, rest or round) started; may lie in the future (lead-in). */
	clockAt: number | null;
	/** Backyard: ticked quota items of the current round and when the quota was done. */
	ticked: number[];
	quotaAt: number | null;
	entries: Record<string, Entry>;
	feeling: 'frisch' | 'normal' | 'platt' | null;
	pain: PainT;
};

const KEY = 'jim.live.v1';
const LEAD_IN = 5;

export function flatten(workout: WorkoutT, perSide: (id: string) => boolean): Step[] {
	const steps: Step[] = [];
	workout.blocks.forEach((block, b) => {
		for (let r = 0; r < block.rounds; r++) {
			if (block.kind === 'backyard') {
				steps.push({ type: 'round', b, r, block });
				continue;
			}
			block.items.forEach((item, i) => {
				const it = { ...item, per_side: item.per_side ?? perSide(item.exercise) };
				steps.push({ type: 'item', b, r, i, item: it, block, last: i === block.items.length - 1 });
			});
			if (block.rest_s && r < block.rounds - 1)
				steps.push({ type: 'rest', b, r, seconds: block.rest_s, block });
		}
	});
	return steps;
}

export const key = (b: number, r: number, i: number) => `${b}-${r}-${i}`;

/** Seconds a timed item takes, both sides included. */
export const itemSeconds = (item: ItemT) => (item.seconds ?? 0) * (item.per_side ? 2 : 1);

class Live {
	s = $state<State | null>(null);
	now = $state(Date.now());
	#tick: ReturnType<typeof setInterval> | undefined;
	#lastBeep = -1;

	steps = $derived(this.s ? flatten(this.s.workout, (id) => training.lib.get(id)?.per_side ?? false) : []);
	current = $derived(this.s ? this.steps[this.s.step] : undefined);

	restore() {
		try {
			const raw = localStorage.getItem(KEY);
			if (raw) {
				this.s = JSON.parse(raw);
				if (this.s?.stage === 'run') this.#run();
			}
		} catch {
			this.s = null;
		}
	}

	#save() {
		try {
			if (this.s) localStorage.setItem(KEY, JSON.stringify(this.s));
			else localStorage.removeItem(KEY);
		} catch {
			// ignore
		}
	}

	begin(workout: WorkoutT, kind: 'workout' | 'routine' = 'workout', ref?: string) {
		this.s = {
			id: uuid(),
			kind,
			ref,
			workout: structuredClone($state.snapshot(workout)) as WorkoutT,
			startedAt: Date.now(),
			stage: kind === 'routine' ? 'run' : 'check',
			step: 0,
			clockAt: null,
			ticked: [],
			quotaAt: null,
			entries: {},
			feeling: null,
			pain: {}
		};
		if (kind === 'routine') this.#run();
		this.#save();
	}

	/** After the joint check: create the session row and start. */
	startWorkout() {
		const s = this.s;
		if (!s) return;
		s.stage = 'run';
		training.put('sessions', {
			id: s.id,
			workout_id: s.workout.id,
			title: s.workout.title,
			plan_version: training.planVersionId,
			started_at: new Date(s.startedAt).toISOString(),
			finished_at: null,
			feeling: s.feeling,
			pain_before: s.pain,
			source: 'app'
		});
		this.#run();
		this.#save();
	}

	#run() {
		void keepAwake(true);
		clearInterval(this.#tick);
		this.#tick = setInterval(() => this.#onTick(), 250);
	}

	#stop() {
		clearInterval(this.#tick);
		this.#tick = undefined;
		void keepAwake(false);
	}

	/** Seconds since the clock of the current step started (negative during lead-in). */
	get elapsed() {
		return this.s?.clockAt == null ? 0 : (this.now - this.s.clockAt) / 1000;
	}

	#onTick() {
		this.now = Date.now();
		const s = this.s;
		const step = this.current;
		if (!s || !step || s.clockAt == null) return;
		const t = this.elapsed;
		const whole = Math.floor(t);

		if (step.type === 'item' && step.item.seconds) {
			const total = itemSeconds(step.item);
			if (t < 0 && whole !== this.#lastBeep && whole >= -3) tick();
			if (whole === 0 && this.#lastBeep < 0) go();
			if (step.item.per_side && whole === step.item.seconds && this.#lastBeep !== whole) ding();
			if (total - whole <= 3 && total - whole > 0 && this.#lastBeep !== whole) tick();
			this.#lastBeep = whole;
			if (t >= total) {
				doneTone();
				this.#record(step, { seconds: total });
				this.next(true);
			}
		} else if (step.type === 'rest') {
			const left = step.seconds - whole;
			if (left <= 3 && left > 0 && this.#lastBeep !== whole) tick();
			this.#lastBeep = whole;
			if (t >= step.seconds) {
				go();
				this.next();
			}
		} else if (step.type === 'round') {
			const length = step.block.round_s ?? 300;
			const left = length - whole;
			if (left === 60 && this.#lastBeep !== whole) ding();
			if (left <= 3 && left > 0 && this.#lastBeep !== whole) tick();
			this.#lastBeep = whole;
			if (t >= length) this.#endRound(step, true);
		}
	}

	// ------------------------------------------------------------ steps
	startClock(lead = 0) {
		if (!this.s) return;
		this.s.clockAt = Date.now() + lead * 1000;
		this.#lastBeep = -99;
		if (!lead) go();
		this.#save();
	}

	/** Suggested weight and reps for an item, from the last time. */
	suggestion(item: ItemT) {
		const ex = training.lib.get(item.exercise);
		if (!ex) return { weight: item.weight, up: false };
		return suggestWeight(item, ex, training.lastSets(item.exercise));
	}

	entry(b: number, r: number, i: number) {
		return this.s?.entries[key(b, r, i)];
	}

	setEntry(b: number, r: number, i: number, e: Entry) {
		if (!this.s) return;
		this.s.entries[key(b, r, i)] = { ...this.s.entries[key(b, r, i)], ...e };
		this.#save();
	}

	#record(step: Extract<Step, { type: 'item' }>, e: Entry) {
		const s = this.s;
		if (!s) return;
		const k = key(step.b, step.r, step.i);
		const merged = { id: uuid(), ...s.entries[k], ...e };
		s.entries[k] = merged;
		if (s.kind !== 'workout' || merged.skipped) return;
		training.put('set_logs', {
			id: merged.id,
			session_id: s.id,
			block: step.b,
			round: step.r,
			exercise: step.item.exercise,
			reps: merged.reps ?? null,
			seconds: merged.seconds ?? null,
			weight: merged.weight ?? null,
			created_at: new Date().toISOString()
		});
	}

	/** Mark the current reps item as done with these numbers. */
	complete(e: Entry) {
		const step = this.current;
		if (step?.type !== 'item') return;
		this.#record(step, e);
		this.next();
	}

	skip() {
		const step = this.current;
		if (step?.type === 'item') this.#record(step, { skipped: true });
		if (step?.type === 'round') return this.#endRound(step, false);
		this.next();
	}

	next(auto = false) {
		const s = this.s;
		if (!s) return;
		const prev = this.current;
		s.step++;
		s.clockAt = null;
		s.ticked = [];
		s.quotaAt = null;
		const step = this.current;
		if (!step) {
			s.stage = 'finish';
			this.#stop();
		} else if (step.type === 'rest') {
			this.startClock();
		} else if (step.type === 'round' && step.r > 0) {
			this.startClock();
		} else if (step.type === 'item' && step.item.seconds && (auto || prev?.type === 'rest')) {
			// Timed items flow on their own after a short lead-in.
			this.startClock(LEAD_IN);
		}
		this.#save();
	}

	back() {
		const s = this.s;
		if (!s || s.step === 0) return;
		s.step--;
		s.clockAt = null;
		s.ticked = [];
		s.quotaAt = null;
		this.#save();
	}

	// ------------------------------------------------------------ backyard
	toggleQuota(i: number) {
		const s = this.s;
		const step = this.current;
		if (!s || step?.type !== 'round' || s.clockAt == null) return;
		s.ticked = s.ticked.includes(i) ? s.ticked.filter((x) => x !== i) : [...s.ticked, i];
		if (s.ticked.length === step.block.items.length && s.quotaAt == null) {
			s.quotaAt = Date.now();
			ding();
		} else if (s.ticked.length < step.block.items.length) s.quotaAt = null;
		this.#save();
	}

	#endRound(step: Extract<Step, { type: 'round' }>, timeUp: boolean) {
		const s = this.s;
		if (!s) return;
		const finished =
			s.quotaAt != null && s.clockAt != null ? Math.round((s.quotaAt - s.clockAt) / 1000) : null;
		if (s.kind === 'workout' && (timeUp || finished != null)) {
			training.put('round_logs', {
				id: uuid(),
				session_id: s.id,
				block: step.b,
				round: step.r,
				round_s: step.block.round_s ?? 300,
				finished_s: finished,
				created_at: new Date().toISOString()
			});
			step.block.items.forEach((it, i) =>
				this.#record(
					{ type: 'item', b: step.b, r: step.r, i, item: it, block: step.block, last: false },
					{
						reps: it.reps && /^\d+$/.test(it.reps) ? Number(it.reps) : undefined,
						weight: it.weight
					}
				)
			);
		}
		if (timeUp) go();
		this.next();
	}

	/** Backyard results of this workout so far, for the round screen. */
	roundTimes(b: number) {
		const s = this.s;
		if (!s) return [];
		return training.rounds
			.filter((r) => r.session_id === s.id && r.block === b)
			.sort((a, c) => a.round - c.round)
			.map((r) => r.finished_s);
	}

	// ------------------------------------------------------------ end
	finish(data: { effort: number | null; pain: PainT; note: string }) {
		const s = this.s;
		if (!s) return;
		if (s.kind === 'routine' && s.ref) {
			const day = new Date();
			const iso = new Date(day.getTime() - day.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
			training.put('checkins', { id: uuid(), day: iso, kind: s.ref, pain: {}, note: data.note });
		}
		if (s.kind === 'workout') {
			training.put('sessions', {
				id: s.id,
				finished_at: new Date().toISOString(),
				effort: data.effort,
				pain_after: data.pain,
				note: data.note
			});
		}
		this.cancel();
	}

	cancel() {
		this.#stop();
		this.s = null;
		this.#save();
	}
}

export const live = new Live();
