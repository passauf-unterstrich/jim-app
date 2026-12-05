<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import ExerciseCard from '#lib/components/ExerciseCard.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { training } from '#lib/training.svelte.ts';

	const id = $derived(page.url.searchParams.get('id') ?? '');
	const ex = $derived(training.lib.get(id));
	const history = $derived(
		training.sets
			.filter((s) => s.exercise === id && (s.reps != null || s.seconds != null))
			.sort((a, b) => b.created_at.localeCompare(a.created_at))
			.slice(0, 12)
	);
	const variant = (vid: string | undefined) => (vid ? training.lib.get(vid) : undefined);
</script>

<svelte:head><title>{ex?.name ?? 'Übung'} · Jim</title></svelte:head>

<div class="page">
	<header class="page-head">
		<a class="back small muted" href={resolve('/uebungen')}><Icon name="back" size={16} /> Übungen</a>
		<h1>{ex?.name ?? 'Unbekannte Übung'}</h1>
	</header>

	{#if ex}
		<ExerciseCard {ex} expanded />

		{#if ex.easier || ex.harder || ex.home}
			<section>
				<h3 class="section-title">Varianten</h3>
				<div class="list">
					{#each [['Leichter', ex.easier], ['Schwerer', ex.harder], ['Ohne Geräte', ex.home]] as [label, vid] (label)}
						{@const v = variant(vid)}
						{#if v}
							<a class="list-item" href="{resolve('/uebung')}?id={v.id}">
								<span class="tiny muted label">{label}</span>
								<span style="flex:1">{v.name}</span>
								<Icon name="chevron" size={16} />
							</a>
						{/if}
					{/each}
				</div>
			</section>
		{/if}

		{#if history.length}
			<section>
				<h3 class="section-title">Zuletzt</h3>
				<div class="list">
					{#each history as h (h.id)}
						<div class="list-item small">
							<span class="muted" style="flex:1">
								{new Date(h.created_at).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })}
							</span>
							<span class="num">
								{h.weight != null ? `${h.weight} kg · ` : ''}{h.reps != null
									? `${h.reps} Wdh`
									: `${h.seconds} s`}
							</span>
						</div>
					{/each}
				</div>
			</section>
		{/if}
	{/if}
</div>

<style>
	.back {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		text-decoration: none;
		margin-bottom: 8px;
	}
	.label {
		min-width: 6.5em;
	}
</style>
