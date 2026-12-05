<script lang="ts">
	// One exercise in three layers: at a glance (body line, one focus),
	// one tap deeper (steps, feel, mistakes, stop), and the full card when it is new.
	import type { ExerciseT } from '#shared/schema.ts';
	import { STRESS } from '#shared/schema.ts';
	import BodyLine from './BodyLine.svelte';
	import Photos from './Photos.svelte';

	let {
		ex,
		focusIndex = 0,
		expanded = false,
		photo = true
	}: { ex: ExerciseT; focusIndex?: number; expanded?: boolean; photo?: boolean } = $props();

	let more = $derived(expanded);
	const focus = $derived(ex.focus[focusIndex % ex.focus.length]);
</script>

<article class="card">
	{#if photo && ex.photo}<Photos id={ex.id} />{/if}
	<BodyLine body={ex.body} />
	<p class="focus">{focus}</p>

	<button class="more small" onclick={() => (more = !more)} aria-expanded={more}>
		{more ? 'Weniger' : 'Anleitung'}
	</button>

	{#if more}
		<div class="details">
			<p class="muted">{ex.short}</p>
			{#if ex.focus.length > 1}
				<ul class="cues">
					{#each ex.focus.filter((f) => f !== focus) as f, i (i)}<li>{f}</li>{/each}
				</ul>
			{/if}
			<ol class="steps">
				{#each ex.steps as s, i (i)}<li>{s}</li>{/each}
			</ol>
			{#if ex.feel}
				<p class="small"><span class="muted">Spüren:</span> {ex.feel}</p>
			{/if}
			{#if ex.mistakes.length}
				<div class="mistakes">
					{#each ex.mistakes as m, i (i)}
						<p class="small"><span class="muted">{m.wrong}</span> {m.fix}</p>
					{/each}
				</div>
			{/if}
			{#if ex.stop}
				<p class="small stop"><b>Stopp, wenn:</b> {ex.stop}</p>
			{/if}
			{#if ex.equipment}
				<p class="tiny muted">{ex.equipment}</p>
			{/if}
			{#if ex.stress.length}
				<p class="tiny faint">Belastet: {ex.stress.map((s) => STRESS[s]).join(', ')}</p>
			{/if}
		</div>
	{/if}
</article>

<style>
	.card {
		display: grid;
		gap: 14px;
	}
	.focus {
		font-size: 19px;
		font-weight: 500;
		line-height: 1.35;
	}
	.more {
		justify-self: start;
		color: var(--muted);
		text-decoration: underline;
		text-underline-offset: 4px;
		padding: 4px 0;
	}
	.details {
		display: grid;
		gap: 12px;
		padding-top: 4px;
	}
	.steps,
	.cues {
		margin: 0;
		padding-left: 20px;
		display: grid;
		gap: 6px;
	}
	.mistakes {
		display: grid;
		gap: 6px;
	}
	.stop b {
		color: var(--yellow);
		font-weight: 600;
	}
</style>
