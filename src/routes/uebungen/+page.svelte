<script lang="ts">
	import { resolve } from '$app/paths';
	import { MUSCLES, REGIONS, type ExerciseT, type MuscleId } from '#shared/schema.ts';
	import BodyPicker from '#lib/components/BodyPicker.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Thumb from '#lib/components/Thumb.svelte';
	import { training } from '#lib/training.svelte.ts';

	let region = $state<string | null>(null);
	let part = $state<string | null>(null);
	let query = $state('');

	const regionInfo = $derived(REGIONS.find((r) => r.id === region) ?? null);
	// Classics first, then the creative picks, then everything else.
	const order = (e: ExerciseT) => (e.tag === 'klassiker' ? 0 : e.tag === 'geheimtipp' ? 1 : 2);
	const noGear = (e: ExerciseT) => !e.equipment || /^(keine|matte|wand)/i.test(e.equipment);

	// Exercises for the chosen muscle or part ("Alle" = the whole region). Those that
	// hit it first come first, machines before bodyweight.
	const forPart = $derived.by(() => {
		if (!regionInfo) return [];
		const targets = part ? [part as MuscleId] : regionInfo.parts.map((p) => p.id);
		const rank = (e: ExerciseT) =>
			Math.min(...targets.map((t) => (e.muscles.includes(t) ? e.muscles.indexOf(t) : 9)));
		return [...training.lib.values()]
			.filter((e) => rank(e) < 9)
			.sort(
				(a, b) =>
					rank(a) - rank(b) ||
					order(a) - order(b) ||
					Number(noGear(a)) - Number(noGear(b)) ||
					a.name.localeCompare(b.name, 'de')
			)
			.slice(0, part ? 12 : 20);
	});

	const list = $derived(
		[...training.lib.values()]
			.filter((e) => !query || `${e.name} ${e.idea}`.toLowerCase().includes(query.toLowerCase()))
			.sort((a, b) => a.name.localeCompare(b.name, 'de'))
	);
	const inPlan = $derived(
		new Set(
			[
				...training.plan.workouts.flatMap((w) => w.blocks),
				...training.plan.routines.map((r) => ({ items: r.items }))
			].flatMap((b) => b.items.map((i) => i.exercise))
		)
	);
</script>

<svelte:head><title>Übungen · Jim</title></svelte:head>

<div class="page">
	<header class="page-head">
		<p class="eyebrow">{training.lib.size} Übungen</p>
		<h1>Übungen</h1>
	</header>

	<BodyPicker bind:region bind:part />

	<section class="panel" aria-live="polite">
		{#if regionInfo}
			<h2>{regionInfo.label}</h2>
			{#if regionInfo.parts.length > 1}
				<div class="segmented" role="group" aria-label="Bereich">
					<button aria-pressed={part === null} onclick={() => (part = null)}>Alle</button>
					{#each regionInfo.parts as p (p.id)}
						<button aria-pressed={part === p.id} onclick={() => (part = p.id)}>{p.label}</button>
					{/each}
				</div>
				{#if part}<p class="tiny muted">{MUSCLES[part as MuscleId]}</p>{/if}
			{/if}
			<div class="list">
				{#each forPart as e (e.id)}
					<a class="list-item" href="{resolve('/uebung')}?id={e.id}">
						<Thumb id={e.id} photo={e.photo} />
						<div style="flex:1; min-width:0">
							<div class="name">
								{e.name}{#if e.tag === 'geheimtipp'}<span class="badge">Geheimtipp</span>{/if}
							</div>
							<div class="tiny muted clamp">{e.idea}</div>
						</div>
						<span class="tiny faint tag">{noGear(e) ? 'ohne' : 'Gerät'}</span>
					</a>
				{/each}
			</div>
		{:else}
			<p class="muted small">Tippe auf einen Muskel, dann siehst du die besten Übungen dafür.</p>
		{/if}
	</section>

	<a class="list-item basics" href={resolve('/grundkurs')}>
		<Icon name="info" />
		<div style="flex:1">
			<div>Grundkurs: die Körpersprache</div>
			<div class="tiny muted">Bauch fest, Schultern gesetzt … in 5 Minuten einmal lernen</div>
		</div>
		<Icon name="chevron" size={16} />
	</a>

	<section class="stack">
		<h3 class="section-title">Alle Übungen</h3>
		<input class="input" type="search" placeholder="Suchen" bind:value={query} />
		<div class="list">
			{#each list as e (e.id)}
				<a class="list-item" href="{resolve('/uebung')}?id={e.id}">
					<Thumb id={e.id} photo={e.photo} />
					<div style="flex:1; min-width:0">
						<div class="name">
							{e.name}{#if e.tag === 'geheimtipp'}<span class="badge">Geheimtipp</span>{/if}
						</div>
						<div class="tiny muted clamp">{e.idea}</div>
					</div>
					{#if inPlan.has(e.id)}<span class="tiny muted tag">im Plan</span>{/if}
				</a>
			{/each}
		</div>
	</section>
	<p class="tiny faint">Fotos: free-exercise-db, gemeinfrei. Körperform: react-body-highlighter, MIT.</p>
</div>

<style>
	.panel {
		display: grid;
		gap: 14px;
		margin-top: -6px;
	}
	.panel h2 {
		font-size: 26px;
	}
	.tag {
		flex: none;
	}
	.name {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 4px 8px;
	}
	.badge {
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--bg);
		background: var(--text);
		border-radius: 4px;
		padding: 1px 5px;
	}
	.clamp {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.basics {
		border-top: 0.5px solid var(--line);
		border-bottom: 0.5px solid var(--line);
	}
</style>
