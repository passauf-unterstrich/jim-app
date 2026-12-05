<script lang="ts">
	import { resolve } from '$app/paths';
	import { BODY, BODY_LABEL, BODY_POINTS } from '#shared/schema.ts';
	import Icon from '#lib/components/Icon.svelte';
</script>

<svelte:head><title>Grundkurs · Jim</title></svelte:head>

<div class="page">
	<header class="page-head">
		<a class="back small muted" href={resolve('/uebungen')}><Icon name="back" size={16} /> Übungen</a>
		<h1>Die Körpersprache</h1>
		<p class="muted">
			Jede Übung beschreibt fünf Punkte mit immer denselben Wörtern. Lies sie einmal in Ruhe und probier jeden
			Zustand kurz aus. Danach reicht im Gym ein Blick: <b>Bauch fest · Schultern gesetzt</b>.
		</p>
	</header>

	{#each BODY_POINTS as p (p)}
		<section>
			<h3 class="section-title">{BODY_LABEL[p]}</h3>
			<div class="list">
				{#each Object.entries(BODY[p]) as [state, text] (state)}
					<div class="list-item state">
						<b>{state}</b>
						<span class="small">{text}</span>
					</div>
				{/each}
			</div>
		</section>
	{/each}

	<section class="stack">
		<h3 class="section-title">Schmerzampel</h3>
		<p class="small">
			<b>0–3</b> spürbar, aber okay, wenn es am nächsten Morgen nicht schlechter ist.
			<b class="y">4–5</b> gleiche Übung leichter oder mit kürzerem Weg.
			<b class="r">6+</b> oder stechend: Übung tauschen. Ziehen beim Dehnen ist gut, Stechen nie.
		</p>
	</section>
</div>

<style>
	.back {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		text-decoration: none;
		margin-bottom: 8px;
	}
	.state {
		align-items: baseline;
	}
	.state b {
		min-width: 6.5em;
		font-weight: 600;
	}
	.y {
		color: var(--yellow);
	}
	.r {
		color: var(--red);
	}
</style>
