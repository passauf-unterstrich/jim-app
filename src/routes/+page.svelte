<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { PainT, RoutineT, WorkoutT } from '#shared/schema.ts';
	import { activeAway, countedSessions, currentPhase, nextWorkout } from '#shared/logic.ts';
	import Icon from '#lib/components/Icon.svelte';
	import PainInput from '#lib/components/PainInput.svelte';
	import { live } from '#lib/live.svelte.ts';
	import { unlockSound } from '#lib/sound.ts';
	import { todayISO, training, uuid } from '#lib/training.svelte.ts';
	import { notify } from '#lib/toast.svelte.ts';
	import { MUSKEL } from '#lib/app-mode.ts';
	import Muskel from '#lib/components/Muskel.svelte';

	const today = todayISO();
	const plan = $derived(training.plan);
	const done = $derived(countedSessions(plan, training.sessions));
	const phase = $derived(currentPhase(plan, done));
	const away = $derived(activeAway(training.away, today));
	const next = $derived(away && plan.away ? plan.away : nextWorkout(plan, training.sessions));
	const others = $derived(
		[...plan.workouts, ...(plan.away ? [plan.away] : [])].filter((w) => w.id !== next.id)
	);

	const name = (id: string) => training.lib.get(id)?.name ?? id;
	const summary = (w: WorkoutT) =>
		w.blocks
			.filter((b) => b.kind === 'strength' || b.kind === 'backyard')
			.map((b) =>
				b.kind === 'backyard'
					? `${b.rounds} × ${Math.round((b.round_s ?? 300) / 60)} min: ${b.items.map((i) => name(i.exercise)).join(', ')}`
					: b.items.map((i) => name(i.exercise)).join(' + ')
			);

	const dateLabel = new Date().toLocaleDateString('de-DE', {
		weekday: 'long',
		day: 'numeric',
		month: 'long'
	});

	function start(w: WorkoutT) {
		unlockSound();
		if (!live.s) live.begin(w);
		goto(resolve('/einheit'));
	}

	const routineMinutes = (r: RoutineT) =>
		Math.round(
			r.items.reduce((s, it) => {
				const ex = training.lib.get(it.exercise);
				const sides = (it.per_side ?? ex?.per_side) ? 2 : 1;
				return s + (it.seconds ?? 45) * sides + 5;
			}, 0) / 60
		);

	// ------------------------------------------------------------ morning check
	const checked = $derived(training.checkin(today, 'pain'));
	let pain = $state<PainT>({});
	let checking = $state(false);
	function saveCheck() {
		training.put('checkins', { id: uuid(), day: today, kind: 'pain', pain, note: '' });
		checking = false;
		notify('Gespeichert');
	}
</script>

<svelte:head><title>{MUSKEL ? 'Muskel' : 'Heute · Jim'}</title></svelte:head>

{#if MUSKEL}
	<Muskel />
{:else}
	<div class="page">
		<header class="page-head">
			<p class="eyebrow">{dateLabel}</p>
			<h1>Heute</h1>
			<p class="muted small">{phase.name} · Einheit {done + 1} von {phase.until_session}</p>
		</header>

		{#if away}
			<p class="away small">
				<Icon name="plane" size={18} />
				{away.title} bis {new Date(away.ends_on).toLocaleDateString('de-DE', {
					day: 'numeric',
					month: 'long'
				})}. Heimprogramm statt Gym.
			</p>
		{/if}

		<section class="next">
			<div class="letter">{next.id}</div>
			<div class="stack">
				<div>
					<h2>{next.title}</h2>
					<p class="muted small">{next.subtitle} · etwa {next.minutes} min</p>
				</div>
				<ul class="summary small">
					{#each summary(next) as line, i (i)}<li>{line}</li>{/each}
				</ul>
			</div>
		</section>
		<button class="btn primary big block" onclick={() => start(live.s?.workout ?? next)}>
			<Icon name="play" />
			{live.s ? 'Einheit fortsetzen' : 'Einheit starten'}
		</button>

		{#if !live.s}
			<div class="others">
				<span class="tiny muted">Lieber eine andere?</span>
				<div class="row">
					{#each others as w (w.id)}
						<button class="btn small" onclick={() => start(w)} title={w.title}>{w.id} · {w.title}</button>
					{/each}
				</div>
			</div>
		{/if}

		<section>
			<h3 class="section-title">Routinen</h3>
			<div class="list">
				{#each plan.routines as r (r.id)}
					{@const ok = training.checkin(today, r.id)}
					<a class="list-item" href="{resolve('/routine')}?id={r.id}">
						<Icon name={r.id === 'morning' ? 'sun' : r.id === 'evening' ? 'moon' : 'today'} />
						<div style="flex:1">
							<div>{r.title}</div>
							<div class="tiny muted">{r.when} · {routineMinutes(r)} min</div>
						</div>
						{#if ok}<span class="done"><Icon name="check" size={18} /></span>{:else}<Icon
								name="chevron"
								size={16}
							/>{/if}
					</a>
				{/each}
			</div>
		</section>

		<section class="stack">
			<h3 class="section-title">Gelenke heute morgen</h3>
			{#if checked && !checking}
				<button class="list-item" onclick={() => ((pain = checked.pain), (checking = true))}>
					<span style="flex:1" class="small">
						Ellbogen {checked.pain.elbow ?? '–'} · Handgelenk {checked.pain.wrist ?? '–'} · Finger {checked
							.pain.finger ?? '–'}
					</span>
					<span class="tiny muted">ändern</span>
				</button>
			{:else if checking}
				<PainInput bind:value={pain} />
				<button class="btn block" onclick={saveCheck}>Speichern</button>
			{:else}
				<button class="btn block" onclick={() => (checking = true)}>Kurz eintragen</button>
			{/if}
		</section>
	</div>
{/if}

<style>
	.next {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 18px;
		align-items: start;
	}
	.letter {
		font-size: 64px;
		font-weight: 700;
		line-height: 0.9;
		letter-spacing: -0.04em;
	}
	.summary {
		margin: 0;
		padding: 0;
		list-style: none;
		display: grid;
		gap: 4px;
		color: var(--muted);
	}
	.others {
		display: grid;
		gap: 8px;
		margin-top: -12px;
	}
	.others .row {
		flex-wrap: wrap;
		gap: 8px;
	}
	.away {
		display: flex;
		gap: 8px;
		align-items: center;
		color: var(--muted);
	}
	.done {
		color: var(--text);
	}
</style>
