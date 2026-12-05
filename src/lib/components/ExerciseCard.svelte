<script lang="ts">
	// One exercise in two layers. At a glance: the idea (a picture in the head and
	// the purpose), the body line and one focus.
	// One tap deeper: everything, precisely, in a fixed order that never changes,
	// so after a few times you know exactly where to look.
	import type { ExerciseT } from '#shared/schema.ts';
	import { BODY, BODY_LABEL, BODY_POINTS } from '#shared/schema.ts';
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
	const points = $derived(BODY_POINTS.filter((p) => ex.body[p]));
	const meaning = (p: (typeof BODY_POINTS)[number]) =>
		(BODY[p] as Record<string, string>)[ex.body[p] as string];
</script>

<article class="card">
	{#if photo && ex.photo}<Photos id={ex.id} />{/if}
	<p class="idea">{ex.idea}</p>
	<BodyLine body={ex.body} />
	<p class="focus"><span class="muted">Achte auf:</span> {focus}</p>

	<button class="more small" onclick={() => (more = !more)} aria-expanded={more}>
		{more ? 'Schließen' : 'Genau erklärt'}
	</button>

	{#if more}
		<div class="details">
			{#if ex.equipment}
				<section>
					<h4>Ausrüstung</h4>
					<p class="small">{ex.equipment}</p>
				</section>
			{/if}

			<section>
				<h4>So geht's</h4>
				<ol class="steps">
					{#each ex.steps as s, i (i)}<li>{s}</li>{/each}
				</ol>
			</section>

			{#if points.length}
				<section>
					<h4>Körper</h4>
					<dl class="body">
						{#each points as p (p)}
							<dt>{BODY_LABEL[p]} <b>{ex.body[p]}</b></dt>
							<dd>{meaning(p)}</dd>
						{/each}
					</dl>
				</section>
			{/if}

			<section>
				<h4>Wichtig</h4>
				<ul class="cues">
					{#each ex.focus as f, i (i)}<li>{f}</li>{/each}
				</ul>
			</section>

			{#if ex.feel}
				<section>
					<h4>Spüren</h4>
					<p class="small">{ex.feel}</p>
				</section>
			{/if}

			{#if ex.mistakes.length}
				<section>
					<h4>Typische Fehler</h4>
					<div class="mistakes">
						{#each ex.mistakes as m, i (i)}
							<div>
								<p class="small muted">{m.wrong}</p>
								<p class="small">{m.fix}</p>
							</div>
						{/each}
					</div>
				</section>
			{/if}

			{#if ex.stop}
				<section>
					<h4 class="stop">Stopp, wenn</h4>
					<p class="small">{ex.stop}</p>
				</section>
			{/if}
		</div>
	{/if}
</article>

<style>
	.card {
		display: grid;
		gap: 14px;
	}
	.idea {
		font-size: 19px;
		font-weight: 500;
		line-height: 1.35;
	}
	.focus {
		font-size: 16px;
		line-height: 1.4;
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
		gap: 18px;
		padding-top: 4px;
	}
	section {
		display: grid;
		gap: 8px;
		padding-top: 14px;
		border-top: 0.5px solid var(--line);
	}
	h4 {
		margin: 0;
		font-size: 13px;
		font-weight: 500;
		color: var(--muted);
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}
	.steps,
	.cues {
		margin: 0;
		padding-left: 20px;
		display: grid;
		gap: 8px;
		font-size: 16px;
	}
	.body {
		margin: 0;
		display: grid;
		gap: 4px;
	}
	.body dt {
		font-size: 15px;
		color: var(--muted);
		margin-top: 6px;
	}
	.body dt b {
		color: var(--text);
		font-weight: 600;
	}
	.body dd {
		margin: 0;
		font-size: 15px;
	}
	.mistakes {
		display: grid;
		gap: 12px;
	}
	.stop {
		color: var(--yellow);
	}
</style>
