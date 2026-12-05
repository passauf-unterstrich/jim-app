<script lang="ts">
	// Leads through a workout or routine, one step at a time.
	// Gym rule: one glance, one big button. Everything else is a tap deeper.
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { ItemT, PainT } from '#shared/schema.ts';
	import { clock } from '#lib/timers.svelte.ts';
	import { itemSeconds, live } from '#lib/live.svelte.ts';
	import { unlockSound } from '#lib/sound.ts';
	import { training } from '#lib/training.svelte.ts';
	import ExerciseCard from './ExerciseCard.svelte';
	import Photos from './Photos.svelte';
	import Icon from './Icon.svelte';
	import PainInput from './PainInput.svelte';

	const s = $derived(live.s);
	const step = $derived(live.current);
	const ex = (id: string) => training.lib.get(id);
	const name = (id: string) => ex(id)?.name ?? id;

	const KIND: Record<string, string> = {
		warmup: 'Aufwärmen',
		strength: 'Kraft',
		backyard: 'Backyard',
		stretch: 'Dehnen'
	};

	// How often this exercise was done before: new ones open the full card (learning mode).
	const timesDone = (id: string) =>
		new Set(training.sets.filter((x) => x.exercise === id).map((x) => x.session_id)).size;

	const secs = (n: number) => (n >= 90 && n % 60 === 0 ? `${n / 60} min` : `${n} s`);
	const target = (it: ItemT) =>
		[
			it.reps ? (/[a-z]/i.test(it.reps) ? it.reps : `${it.reps} Wdh`) : '',
			it.seconds ? secs(it.seconds) : '',
			it.per_side ? 'je Seite' : ''
		]
			.filter(Boolean)
			.join(' ');

	// ------------------------------------------------------------ reps input
	let reps = $state<number | undefined>(undefined);
	let weight = $state<number | undefined>(undefined);
	let shown = $state('');
	$effect(() => {
		if (step?.type !== 'item' || !s) return;
		const k = `${s.step}`;
		if (shown === k) return;
		shown = k;
		const prev = live.entry(step.b, step.r, step.i);
		const prevRound = step.r > 0 ? live.entry(step.b, step.r - 1, step.i) : undefined;
		const range = step.item.reps?.match(/\d+/g)?.map(Number);
		reps = prev?.reps ?? prevRound?.reps ?? (range ? range[range.length - 1] : undefined);
		weight = prev?.weight ?? prevRound?.weight ?? live.suggestion(step.item).weight;
	});

	// Backyard: which quota item shows its full explanation.
	let openInfo = $state<number | null>(null);

	const nextStep = $derived(s ? live.steps[s.step + 1] : undefined);
	const nextLabel = $derived.by(() => {
		const n = nextStep?.type === 'rest' && s ? live.steps[s.step + 2] : nextStep;
		if (!n) return 'Ende';
		if (n.type === 'item') return `${name(n.item.exercise)} · ${target(n.item)}`;
		if (n.type === 'round') return `Backyard Runde ${n.r + 1}`;
		return 'Pause';
	});

	const progress = $derived(s ? Math.round((s.step / Math.max(1, live.steps.length)) * 100) : 0);

	// ------------------------------------------------------------ timers
	const remaining = (total: number) => Math.max(0, Math.ceil(total - live.elapsed));
	const leadIn = $derived(s?.clockAt != null && live.elapsed < 0);

	// ------------------------------------------------------------ end
	let effort = $state<number | null>(null);
	let painAfter = $state<PainT>({});
	let note = $state('');
	function save() {
		const routine = s?.kind === 'routine';
		live.finish({ effort, pain: painAfter, note });
		goto(resolve(routine ? '/' : '/verlauf'));
	}

	function quit() {
		if (
			confirm(
				s?.kind === 'workout' ? 'Einheit abbrechen? Bisherige Sätze bleiben gespeichert.' : 'Routine beenden?'
			)
		) {
			live.cancel();
			goto(resolve('/'));
		}
	}

	const minutesSoFar = $derived(s ? Math.round((live.now - s.startedAt) / 60000) : 0);
	const highPain = $derived(Object.values(s?.pain ?? {}).some((v) => (v ?? 0) >= 6));
</script>

{#if s}
	<div class="runner">
		<header class="top">
			<button class="icon-btn" onclick={quit} aria-label="Beenden"><Icon name="close" /></button>
			<div class="where">
				<span class="tiny muted">
					{s.workout.id.length === 1 && s.kind === 'workout' ? `${s.workout.id} · ` : ''}{s.workout.title}
				</span>
				{#if step && s.kind === 'workout'}<span class="small">{step.block.title}</span>{/if}
			</div>
			<button
				class="icon-btn"
				onclick={() => live.back()}
				aria-label="Zurück"
				disabled={s.step === 0 || s.stage !== 'run'}
			>
				<Icon name="undo" />
			</button>
		</header>
		<div class="bar"><span style="width:{progress}%"></span></div>

		{#if s.stage === 'check'}
			<section class="stack-lg">
				<h1>Wie geht's dir?</h1>
				<div class="segmented" role="group" aria-label="Befinden">
					{#each ['frisch', 'normal', 'platt'] as f (f)}
						<button aria-pressed={s.feeling === f} onclick={() => (s.feeling = f as never)}>{f}</button>
					{/each}
				</div>
				<PainInput bind:value={s.pain} />
				{#if highPain}
					<p class="small warn">
						Ein Gelenk ist heute bei 6 oder mehr. Mach lieber die lockere Einheit D oder sag mir im Chat
						Bescheid, dann tausche ich Übungen.
					</p>
				{:else if s.feeling === 'platt'}
					<p class="small muted">
						Platt ist okay. Gewichte heute eine Stufe leichter, die Runden in deinem Tempo.
					</p>
				{/if}
				<button
					class="btn primary big block"
					onclick={() => {
						unlockSound();
						live.startWorkout();
					}}
				>
					Los geht's
				</button>
			</section>
		{:else if s.stage === 'run' && step}
			{#if step.type === 'item'}
				{@const e = ex(step.item.exercise)}
				{@const timed = !!step.item.seconds}
				<section class="stack-lg">
					<div class="title">
						<p class="eyebrow">
							{KIND[step.block.kind]}{step.block.rounds > 1
								? ` · Durchgang ${step.r + 1} von ${step.block.rounds}`
								: ''}
						</p>
						<h1>{name(step.item.exercise)}</h1>
						<p class="muted">{target(step.item)}{step.item.note ? ` · ${step.item.note}` : ''}</p>
					</div>
					{#if e?.photo}<Photos id={e.id} />{/if}

					{#if timed}
						{@const total = itemSeconds(step.item)}
						<div class="clock num" class:lead={leadIn}>
							{#if s.clockAt == null}
								{clock(total)}
							{:else if leadIn}
								{Math.ceil(-live.elapsed)}
							{:else}
								{clock(remaining(total))}
							{/if}
						</div>
						{#if step.item.per_side && s.clockAt != null && !leadIn}
							<p class="side">{live.elapsed < (step.item.seconds ?? 0) ? 'Erste Seite' : 'Zweite Seite'}</p>
						{:else if leadIn}
							<p class="side muted">gleich geht's los</p>
						{/if}
						{#if s.clockAt == null}
							<button class="btn primary big block" onclick={() => (unlockSound(), live.startClock())}>
								<Icon name="play" /> Start
							</button>
						{:else}
							<button class="btn block" onclick={() => live.next(true)}>Weiter</button>
						{/if}
					{:else}
						<div class="inputs">
							{#if e?.load}
								<div class="stepper">
									<span class="tiny muted">{e.id === 'assisted-pullup' ? 'Hilfe kg' : 'kg'}</span>
									<div class="row">
										<button
											class="icon-btn"
											aria-label="weniger"
											onclick={() => (weight = Math.max(0, (weight ?? 0) - (e.increment ?? 1)))}
										>
											<Icon name="minus" />
										</button>
										<span class="val num">{weight ?? '–'}</span>
										<button
											class="icon-btn"
											aria-label="mehr"
											onclick={() => (weight = (weight ?? 0) + (e.increment ?? 1))}
										>
											<Icon name="plus" />
										</button>
									</div>
								</div>
							{/if}
							<div class="stepper">
								<span class="tiny muted">Wdh{step.item.per_side ? ' je Seite' : ''}</span>
								<div class="row">
									<button
										class="icon-btn"
										aria-label="weniger"
										onclick={() => (reps = Math.max(0, (reps ?? 0) - 1))}
									>
										<Icon name="minus" />
									</button>
									<span class="val num">{reps ?? '–'}</span>
									<button class="icon-btn" aria-label="mehr" onclick={() => (reps = (reps ?? 0) + 1)}>
										<Icon name="plus" />
									</button>
								</div>
							</div>
						</div>
						{#if live.suggestion(step.item).up && step.r === 0}
							<p class="small">
								Letztes Mal alle Sätze geschafft: heute eine Stufe {e?.id === 'assisted-pullup'
									? 'weniger Hilfe'
									: 'mehr'}.
							</p>
						{/if}
						<button class="btn primary big block" onclick={() => live.complete({ reps, weight })}>
							<Icon name="check" /> Erledigt
						</button>
					{/if}

					{#if e}<ExerciseCard
							ex={e}
							focusIndex={step.r}
							expanded={timesDone(e.id) < 1 && !timed}
							photo={false}
						/>{/if}

					<div class="spread foot">
						<span class="tiny muted">Danach: {nextLabel}</span>
						<button class="tiny muted link" onclick={() => live.skip()}>Überspringen</button>
					</div>
				</section>
			{:else if step.type === 'rest'}
				<section class="stack-lg center">
					<p class="eyebrow">Pause</p>
					<div class="clock num">{clock(remaining(step.seconds))}</div>
					<p class="muted">Gleich: {nextLabel}</p>
					<button class="btn block" onclick={() => live.next()}><Icon name="next" /> Weiter</button>
				</section>
			{:else if step.type === 'round'}
				{@const length = step.block.round_s ?? 300}
				{@const times = live.roundTimes(step.b)}
				<section class="stack-lg">
					<div class="title">
						<p class="eyebrow">Backyard · Runde {step.r + 1} von {step.block.rounds}</p>
						{#if s.clockAt == null}
							<h1>Pensum in {Math.round(length / 60)} Minuten</h1>
							<p class="muted small">
								So schnell wie sauber möglich. Was übrig bleibt, ist Pause. Bei 0:00 startet die nächste
								Runde.
							</p>
						{/if}
					</div>
					{#if s.clockAt != null}
						<div class="clock huge num">{clock(remaining(length))}</div>
						{#if s.quotaAt != null}
							<p class="side">Geschafft in {clock(Math.round((s.quotaAt - s.clockAt) / 1000))}. Pause.</p>
						{/if}
					{/if}
					<div class="list quota">
						{#each step.block.items as it, i (i)}
							{@const on = s.ticked.includes(i)}
							{@const qe = ex(it.exercise)}
							<div class="qrow">
								<div class="qline">
									<button
										class="list-item"
										class:on
										onclick={() => live.toggleQuota(i)}
										disabled={s.clockAt == null}
									>
										<span class="tick" class:on>
											{#if on}<Icon name="check" size={18} />{/if}
										</span>
										<span class="q">
											<span class="qn">
												{it.reps ?? ''}
												{name(it.exercise)}{it.weight ? ` · ${it.weight} kg` : ''}
											</span>
											{#if qe && !on && openInfo !== i}<span class="tiny muted">{qe.focus[0]}</span>{/if}
										</span>
									</button>
									{#if qe}
										<button
											class="icon-btn"
											aria-label="{qe.name} genau erklärt"
											aria-expanded={openInfo === i}
											onclick={() => (openInfo = openInfo === i ? null : i)}
										>
											<Icon name="info" size={20} />
										</button>
									{/if}
								</div>
								{#if qe && openInfo === i}
									<div class="qcard"><ExerciseCard ex={qe} expanded /></div>
								{/if}
							</div>
						{/each}
					</div>
					{#if s.clockAt == null}
						<button class="btn primary big block" onclick={() => (unlockSound(), live.startClock())}>
							<Icon name="play" /> Runde starten
						</button>
					{/if}
					{#if times.length}
						<p class="tiny muted num">
							Bisher: {times.map((t) => (t == null ? 'nicht geschafft' : clock(t))).join(' · ')}
						</p>
					{/if}
					<div class="spread foot">
						<span class="tiny muted">Danach: {nextLabel}</span>
						<button class="tiny muted link" onclick={() => live.skip()}>Runde beenden</button>
					</div>
				</section>
			{/if}
		{:else if s.stage === 'finish'}
			<section class="stack-lg">
				<p class="eyebrow">{minutesSoFar} Minuten</p>
				<h1>{s.kind === 'workout' ? 'Stark.' : 'Fertig.'}</h1>
				{#if s.kind === 'workout'}
					<div class="stack">
						<span class="small muted">Wie hart war es? (1 locker – 10 Limit)</span>
						<div class="effort">
							{#each Array.from({ length: 10 }, (_, i) => i + 1) as n (n)}
								<button aria-pressed={effort === n} onclick={() => (effort = n)}>{n}</button>
							{/each}
						</div>
					</div>
					<div class="stack">
						<span class="small muted">Gelenke jetzt</span>
						<PainInput bind:value={painAfter} />
					</div>
				{/if}
				<label class="field">
					Notiz
					<textarea
						class="input"
						bind:value={note}
						placeholder="Was war leicht, was schwer? Oder sag es mir später im Chat."></textarea>
				</label>
				<button class="btn primary big block" onclick={save}>Speichern</button>
			</section>
		{/if}
	</div>
{:else}
	<div class="page">
		<p class="empty">Gerade läuft nichts.</p>
		<a class="btn block" href={resolve('/')}>Zu Heute</a>
	</div>
{/if}

<style>
	.runner {
		max-width: 560px;
		margin: 0 auto;
		padding: calc(8px + var(--safe-top)) 20px calc(40px + var(--safe-bottom));
		display: grid;
		gap: 20px;
	}
	.runner > :global(*),
	.stack-lg > :global(*) {
		min-width: 0;
	}
	h1 {
		font-size: 30px;
		hyphens: auto;
		overflow-wrap: break-word;
	}
	.top {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 8px;
	}
	.where {
		display: grid;
		text-align: center;
		line-height: 1.25;
	}
	.bar {
		height: 2px;
		background: var(--line);
		margin-top: -10px;
	}
	.bar span {
		display: block;
		height: 100%;
		background: var(--text);
		transition: width 0.3s ease;
	}
	.stack-lg {
		display: grid;
		gap: 22px;
	}
	.center {
		text-align: center;
		justify-items: center;
		padding-top: 10vh;
	}
	.title {
		display: grid;
		gap: 6px;
	}
	.clock {
		font-size: 96px;
		font-weight: 300;
		line-height: 1;
		letter-spacing: -0.04em;
		text-align: center;
	}
	.clock.huge {
		font-size: 120px;
	}
	.clock.lead {
		color: var(--muted);
	}
	.side {
		text-align: center;
		font-size: 19px;
		font-weight: 500;
		margin-top: -10px;
	}
	.inputs {
		display: flex;
		justify-content: space-around;
		gap: 8px;
	}
	.stepper {
		display: grid;
		justify-items: center;
		gap: 2px;
	}
	.val {
		font-size: 40px;
		font-weight: 600;
		min-width: 2.2ch;
		text-align: center;
	}
	.foot {
		padding-top: 4px;
		border-top: 0.5px solid var(--line);
		padding-top: 14px;
	}
	.link {
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.quota .list-item {
		gap: 14px;
	}
	.quota .list-item:disabled {
		cursor: default;
	}
	.tick {
		width: 30px;
		height: 30px;
		border-radius: 50%;
		border: 1.5px solid var(--faint);
		display: grid;
		place-items: center;
		flex: none;
	}
	.tick.on {
		background: var(--text);
		color: var(--bg);
		border-color: var(--text);
	}
	.q {
		display: grid;
		gap: 2px;
	}
	.qn {
		font-size: 19px;
		font-weight: 500;
	}
	.list-item.on .qn {
		color: var(--faint);
	}
	.qline {
		display: flex;
		align-items: center;
		gap: 4px;
	}
	.qline .list-item {
		flex: 1;
	}
	.qcard {
		padding: 0 0 18px 44px;
	}
	.effort {
		display: grid;
		grid-template-columns: repeat(10, 1fr);
		gap: 4px;
	}
	.effort button {
		height: 44px;
		border-radius: 8px;
		border: 0.5px solid var(--line);
		font-weight: 600;
		color: var(--muted);
	}
	.effort button[aria-pressed='true'] {
		background: var(--text);
		color: var(--bg);
	}
	.warn {
		color: var(--yellow);
	}
</style>
