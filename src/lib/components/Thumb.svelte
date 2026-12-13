<script lang="ts">
	// Small black-and-white start photo for lists. Empty square when there is none,
	// so rows always line up.
	import { resolve } from '$app/paths';

	let { id, photo }: { id: string; photo: boolean } = $props();
	const base = resolve('/').replace(/\/$/, '');
</script>

<span class="thumb" aria-hidden="true">
	{#if photo}<img src="{base}/photos/{id}/1.jpg" alt="" loading="lazy" decoding="async" />{/if}
</span>

<style>
	.thumb {
		display: block;
		flex: none;
		width: 64px;
		height: 48px;
		border-radius: 8px;
		overflow: hidden;
		background: var(--fill);
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: grayscale(1) contrast(1.05) brightness(0.9);
	}
</style>
