<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { WorkoutT } from '#shared/schema.ts';
	import BodyLine from '#lib/components/BodyLine.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Runner from '#lib/components/Runner.svelte';
	import { live } from '#lib/live.svelte.ts';
	import { unlockSound } from '#lib/sound.ts';
	import { training } from '#lib/training.svelte.ts';

	const id = $derived(page.url.searchParams.get('id') ?? 'morning');
	const routine = $derived(training.plan.routines.find((r) => r.id === id));
	const running = $derived(live.s?.kind === 'routine');

	function start() {
		if (!routine) return;
		unlockSound();
		const w: WorkoutT = {
			id: 'R',
			title: routine.title,
			subtitle: routine.when,
			minutes: 10,
			blocks: [{ kind: 'stretch', title: routine.title, rounds: 1, rest_s: 0, items: routine.items }]
		};
		live.begin(w, 'routine', routine.id);
		// The first position starts after a short lead-in.
		live.startClock(5);
	}
</script>

<svelte:head><title>{routine?.title ?? 'Routine'} · Jim</title></svelte:head>

{#if running}
	<Runner />
{:else if routine}
	<div class="page">
		<header class="page-head">
			<a class="back small muted" href={resolve('/')}><Icon name="back" size={16} /> Heute</a>
			<p class="eyebrow">{routine.when}</p>
			<h1>{routine.title}</h1>
			{#if routine.note}<p class="muted">{routine.note}</p>{/if}
		</header>

		<ol class="list items">
			{#each routine.items as it, i (i)}
				{@const ex = training.lib.get(it.exercise)}
				{@const sides = it.per_side ?? ex?.per_side}
				<li class="item">
					<div class="spread">
						<span><span class="faint num">{i + 1}</span> {ex?.name ?? it.exercise}</span>
						<span class="small muted num">
							{it.seconds ? `${it.seconds} s` : `${it.reps} ×`}{sides ? ' je Seite' : ''}
						</span>
					</div>
					{#if ex}
						<p class="small">{ex.focus[0]}</p>
						<BodyLine body={ex.body} />
					{/if}
					{#if it.note}<p class="tiny muted">{it.note}</p>{/if}
				</li>
			{/each}
		</ol>

		<button class="btn primary big block" onclick={start}><Icon name="play" /> Starten</button>
		<p class="tiny muted center">
			<Icon name="sound" size={14} /> Ton an: Jim gibt den Takt vor, du musst nicht auf den Bildschirm schauen.
		</p>
	</div>
{:else}
	<div class="page"><p class="empty">Diese Routine gibt es nicht.</p></div>
{/if}

<style>
	.back {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		text-decoration: none;
		margin-bottom: 8px;
	}
	.items {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.item {
		display: grid;
		gap: 6px;
		padding: 14px 0;
	}
	.faint {
		margin-right: 8px;
	}
	.center {
		text-align: center;
		margin-top: -14px;
	}
</style>
