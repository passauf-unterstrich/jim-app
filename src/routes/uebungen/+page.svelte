<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '#lib/components/Icon.svelte';
	import { training } from '#lib/training.svelte.ts';

	let query = $state('');
	const list = $derived(
		[...training.lib.values()]
			.filter((e) => !query || `${e.name} ${e.short}`.toLowerCase().includes(query.toLowerCase()))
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

	<a class="list-item basics" href={resolve('/grundkurs')}>
		<Icon name="info" />
		<div style="flex:1">
			<div>Grundkurs: die Körpersprache</div>
			<div class="tiny muted">Bauch fest, Schultern gesetzt … in 5 Minuten einmal lernen</div>
		</div>
		<Icon name="chevron" size={16} />
	</a>

	<input class="input" type="search" placeholder="Suchen" bind:value={query} />

	<div class="list">
		{#each list as e (e.id)}
			<a class="list-item" href="{resolve('/uebung')}?id={e.id}">
				<div style="flex:1">
					<div>{e.name}</div>
					<div class="tiny muted">{e.short}</div>
				</div>
				{#if inPlan.has(e.id)}<span class="tiny muted">im Plan</span>{/if}
			</a>
		{/each}
	</div>
	<p class="tiny faint">Fotos: free-exercise-db, gemeinfrei (Unlicense).</p>
</div>

<style>
	.basics {
		border-top: 0.5px solid var(--line);
		border-bottom: 0.5px solid var(--line);
	}
</style>
