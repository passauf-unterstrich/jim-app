<script lang="ts">
	// Start and end position as two real photos that fade into each other.
	// Black and white so they sit calmly in the dark interface.
	import { resolve } from '$app/paths';
	import { t } from '#lib/i18n.svelte.ts';

	const base = resolve('/').replace(/\/$/, '');

	let { id }: { id: string } = $props();
	let end = $state(false);
	let paused = $state(false);

	$effect(() => {
		if (paused) return;
		const t = setInterval(() => (end = !end), 1600);
		return () => clearInterval(t);
	});
</script>

<button
	class="photos"
	onclick={() => (paused = !paused)}
	aria-label={paused ? t('Abspielen', 'Play') : t('Anhalten', 'Pause')}
>
	<img src="{base}/photos/{id}/0.jpg" alt={t('Startposition', 'Start position')} loading="lazy" />
	<img
		src="{base}/photos/{id}/1.jpg"
		alt={t('Endposition', 'End position')}
		loading="lazy"
		class="top"
		class:show={end}
	/>
	<span class="label tiny">{end ? t('Ende', 'End') : 'Start'}</span>
</button>

<style>
	.photos {
		position: relative;
		display: block;
		width: 100%;
		aspect-ratio: 3 / 2;
		border-radius: 12px;
		overflow: hidden;
		background: var(--fill);
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: grayscale(1) contrast(1.05) brightness(0.9);
	}
	.top {
		opacity: 0;
		transition: opacity 0.5s ease;
	}
	.top.show {
		opacity: 1;
	}
	.label {
		position: absolute;
		left: 10px;
		bottom: 8px;
		padding: 2px 8px;
		border-radius: 999px;
		background: rgba(0, 0, 0, 0.6);
		color: var(--text);
	}
</style>
