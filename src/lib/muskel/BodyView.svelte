<script lang="ts">
	// Muskel · Körper: turn the body, tap a muscle, browse exercises as pictures.
	// Deliberately almost no text.
	import { REGIONS, type ExerciseT, type MuscleId } from '#shared/schema.ts';
	import { library } from '#lib/library.ts';
	import { i18n, localize, partLabel, regionLabel, t } from '#lib/i18n.svelte.ts';
	import { resolve } from '$app/paths';
	import BodyPicker from '#lib/components/BodyPicker.svelte';
	import ExerciseCard from '#lib/components/ExerciseCard.svelte';
	import Sheet from '#lib/components/Sheet.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { muskel } from './store.svelte.ts';

	let region = $state<string | null>(null);
	let part = $state<string | null>(null);
	let open = $state<ExerciseT | null>(null);
	let sheet = $state(false);

	const base = resolve('/').replace(/\/$/, '');
	const info = $derived(REGIONS.find((r) => r.id === region) ?? null);
	const noGear = (e: ExerciseT) => !e.equipment || /^(keine|matte|wand|none|mat|wall)/i.test(e.equipment);

	// Geheimtipps first (that is the inspiration), then by how directly they hit the muscle.
	const order = (e: ExerciseT) => (e.tag === 'geheimtipp' ? 0 : e.tag === 'klassiker' ? 1 : 2);
	const list = $derived.by(() => {
		if (!info) return [];
		const targets = part ? [part as MuscleId] : info.parts.map((p) => p.id);
		const rank = (e: ExerciseT) =>
			Math.min(...targets.map((t) => (e.muscles.includes(t) ? e.muscles.indexOf(t) : 9)));
		return [...library.values()]
			.map((e) => localize(e))
			.filter((e) => rank(e) < 9)
			.sort(
				(a, b) =>
					order(a) - order(b) ||
					rank(a) - rank(b) ||
					Number(b.photo) - Number(a.photo) ||
					a.name.localeCompare(b.name, i18n.lang)
			);
	});

	function show(e: ExerciseT) {
		open = e;
		sheet = true;
	}
</script>

<div class="page">
	<BodyPicker bind:region bind:part />

	{#if info}
		<section class="stack">
			<h1>{regionLabel(info)}</h1>
			{#if info.parts.length > 1}
				<div class="segmented" role="group" aria-label={t('Bereich', 'Area')}>
					<button aria-pressed={part === null} onclick={() => (part = null)}>{t('Alle', 'All')}</button>
					{#each info.parts as p (p.id)}
						<button aria-pressed={part === p.id} onclick={() => (part = p.id)}>
							{partLabel(info.id, p)}
						</button>
					{/each}
				</div>
			{/if}
			<div class="grid">
				{#each list as e (e.id)}
					<button class="tile" onclick={() => show(e)}>
						<span class="img">
							{#if e.photo}
								<img src="{base}/photos/{e.id}/1.jpg" alt="" loading="lazy" decoding="async" />
							{/if}
							{#if e.tag === 'geheimtipp'}<span class="badge">{t('Geheimtipp', 'Insider tip')}</span>{/if}
							<span class="gear">{noGear(e) ? t('ohne Gerät', 'no equipment') : ''}</span>
						</span>
						<span class="name">{e.name}</span>
					</button>
				{/each}
			</div>
		</section>
	{/if}
</div>

<Sheet bind:open={sheet} title={open?.name ?? ''}>
	{#if open && (muskel.session || !muskel.configured)}
		{@const inWorkout = !!muskel.current?.items.some((i) => i.exercise === open?.id)}
		<div class="stack">
			<button
				class="btn primary block"
				disabled={inWorkout}
				onclick={() => open && (muskel.add(open), (sheet = false))}
			>
				<Icon name={inWorkout ? 'check' : 'plus'} />
				{inWorkout ? t('Im Workout', 'In workout') : t('Zum Workout', 'Add to workout')}
			</button>
			<ExerciseCard ex={open} />
		</div>
	{:else if open}
		<ExerciseCard ex={open} />
	{/if}
</Sheet>

<style>
	h1 {
		font-size: 30px;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px 10px;
	}
	.tile {
		display: grid;
		gap: 6px;
		text-align: left;
	}
	.img {
		position: relative;
		display: block;
		aspect-ratio: 4 / 3;
		border-radius: 12px;
		overflow: hidden;
		background: var(--fill);
	}
	.img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: grayscale(1) contrast(1.05) brightness(0.85);
	}
	.badge {
		position: absolute;
		left: 6px;
		top: 6px;
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: var(--bg);
		background: var(--text);
		border-radius: 4px;
		padding: 2px 5px;
	}
	.gear {
		position: absolute;
		right: 8px;
		bottom: 6px;
		font-size: 11px;
		color: var(--text);
		text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
	}
	.name {
		font-size: 15px;
		font-weight: 500;
		line-height: 1.25;
	}
</style>
