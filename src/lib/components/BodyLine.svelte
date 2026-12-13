<script lang="ts">
	// The five body points in one line: "Füße verwurzelt · Bauch fest · …".
	// Tap a point to see what the word means.
	import { BODY_POINTS, type BodyPoint } from '#shared/schema.ts';
	import { bodyLabel, bodyMeaning, bodyWord } from '#lib/i18n.svelte.ts';
	import type { ExerciseT } from '#shared/schema.ts';

	let { body }: { body: ExerciseT['body'] } = $props();
	let open = $state<BodyPoint | null>(null);
	const points = $derived(BODY_POINTS.filter((p) => body[p]));
	const meaning = (p: BodyPoint) => bodyMeaning(p, body[p] as string);
</script>

<div class="body">
	<div class="line">
		{#each points as p (p)}
			<button class="chip" aria-expanded={open === p} onclick={() => (open = open === p ? null : p)}>
				<span>{bodyLabel(p)}</span>
				<b>{bodyWord(p, body[p] as string)}</b>
			</button>
		{/each}
	</div>
	{#if open}
		<p class="meaning small">
			<b>{bodyLabel(open)} {bodyWord(open, body[open] as string)}:</b>
			{meaning(open)}
		</p>
	{/if}
</div>

<style>
	.line {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 16px;
	}
	.chip {
		padding: 4px 0;
	}
	.chip[aria-expanded='true'] b {
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.meaning {
		margin-top: 8px;
		color: var(--muted);
	}
	.meaning b {
		color: var(--text);
		font-weight: 600;
	}
</style>
