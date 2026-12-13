<script lang="ts" module>
	// Survives navigating to an exercise and back.
	const memory = $state({ angle: 0, region: null as string | null, part: null as string | null });
</script>

<script lang="ts">
	// A body you turn with your finger. Tap a muscle to pick it.
	// Pure SVG and CSS 3D: nothing to download, works offline, stays smooth.
	import { BODY, CHEST_BANDS, INERT, ALIAS } from '#lib/body.ts';
	import { REGIONS } from '#shared/schema.ts';
	import { t } from '#lib/i18n.svelte.ts';

	let {
		region = $bindable(memory.region),
		part = $bindable(memory.part)
	}: { region?: string | null; part?: string | null } = $props();

	const known = new Set(REGIONS.map((r) => r.id));
	const key = (m: string) => ALIAS[m] ?? m;

	let angle = $state(memory.angle);
	let dragging = $state(false);
	const side = $derived(((Math.round(angle / 180) % 2) + 2) % 2 === 0 ? 'front' : 'back');

	$effect(() => {
		memory.angle = angle;
		memory.region = region;
		memory.part = part;
	});

	function pick(m: string) {
		const k = key(m);
		if (INERT.has(k) || !known.has(k)) return;
		if (region === k) {
			region = null;
			part = null;
			return;
		}
		region = k;
		part = null; // "Alle" first; the parts come one tap later
	}

	// Drag to turn, tap to select. A small move threshold keeps taps reliable.
	let x0 = 0;
	let a0 = 0;
	let down = false;
	let moved = false;
	function onDown(e: PointerEvent) {
		down = true;
		moved = false;
		x0 = e.clientX;
		a0 = angle;
	}
	function onMove(e: PointerEvent) {
		if (!down) return;
		const dx = e.clientX - x0;
		if (!moved && Math.abs(dx) < 8) return;
		if (!moved) {
			moved = true;
			dragging = true;
			(e.currentTarget as Element).setPointerCapture?.(e.pointerId);
		}
		angle = a0 + dx * 0.6;
	}
	function onUp(e: PointerEvent) {
		if (!down) return;
		down = false;
		if (moved) {
			dragging = false;
			angle = Math.round(angle / 180) * 180;
			return;
		}
		const el = document.elementFromPoint(e.clientX, e.clientY) as Element | null;
		const m = el?.closest('polygon')?.getAttribute('data-m');
		if (m) pick(m);
	}
	function turnTo(target: 'front' | 'back') {
		if (target === side) return;
		angle = target === 'front' ? Math.round(angle / 360) * 360 : Math.round((angle - 180) / 360) * 360 + 180;
	}

	const band = $derived(region === 'chest' && part ? CHEST_BANDS[part] : null);
	const cls = (m: string) => {
		const k = key(m);
		if (INERT.has(k)) return 'inert';
		if (!region) return '';
		if (k === region) return band ? 'base' : 'on';
		return 'dim';
	};
</script>

<div class="picker">
	<div
		class="scene"
		role="group"
		aria-label={t('Körper: wischen zum Drehen, tippen zum Auswählen', 'Body: swipe to turn, tap to choose')}
		onpointerdown={onDown}
		onpointermove={onMove}
		onpointerup={onUp}
		onpointercancel={() => ((down = false), (dragging = false), (angle = Math.round(angle / 180) * 180))}
	>
		<div class="flipper" class:dragging style="transform: rotateY({angle}deg)">
			{#each ['front', 'back'] as const as s (s)}
				<div class="face {s}" style:pointer-events={s === side ? 'auto' : 'none'}>
					<svg
						viewBox="0 -10 1000 {s === 'front' ? 2000 : 2220}"
						role="img"
						aria-label={s === 'front' ? t('Vorderseite', 'Front') : t('Rückseite', 'Back')}
					>
						{#each BODY[s] as [m, polys] (m)}
							{#each polys as p, i (i)}
								<polygon points={p} data-m={key(m)} class={cls(m)} />
							{/each}
						{/each}
						{#if s === 'front' && band}
							<clipPath id="chest-band">
								<rect x="0" y={band[0]} width="1000" height={band[1] - band[0]} />
							</clipPath>
							<g clip-path="url(#chest-band)" class="band">
								{#each BODY.front.filter(([m]) => m === 'chest') as [, polys] (polys)}
									{#each polys as p, i (i)}<polygon points={p} />{/each}
								{/each}
							</g>
						{/if}
					</svg>
				</div>
			{/each}
		</div>
	</div>
	<div class="segmented sides" role="group" aria-label={t('Seite', 'Side')}>
		<button aria-pressed={side === 'front'} onclick={() => turnTo('front')}>{t('Vorne', 'Front')}</button>
		<button aria-pressed={side === 'back'} onclick={() => turnTo('back')}>{t('Hinten', 'Back')}</button>
	</div>
	<p class="tiny faint">{t('Wischen zum Drehen, tippen zum Auswählen', 'Swipe to turn, tap to choose')}</p>
</div>

<style>
	.picker {
		display: grid;
		justify-items: center;
		gap: 10px;
	}
	.scene {
		perspective: 1400px;
		touch-action: pan-y;
		user-select: none;
		-webkit-user-select: none;
		cursor: grab;
	}
	.flipper {
		position: relative;
		transform-style: preserve-3d;
		transition: transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1);
	}
	.flipper.dragging {
		transition: none;
	}
	.face {
		backface-visibility: hidden;
		-webkit-backface-visibility: hidden;
	}
	.face.back {
		position: absolute;
		inset: 0;
		transform: rotateY(180deg);
		display: grid;
		justify-items: center;
	}
	svg {
		display: block;
		height: min(52vh, 440px);
		width: auto;
		overflow: visible;
	}
	polygon {
		fill: rgba(255, 255, 255, 0.17);
		transition:
			fill 0.18s ease,
			opacity 0.18s ease;
	}
	polygon.inert {
		fill: rgba(255, 255, 255, 0.08);
	}
	polygon.on,
	.band polygon {
		fill: var(--text);
	}
	polygon.dim {
		opacity: 0.45;
	}
	.band {
		pointer-events: none;
	}
	.sides {
		width: 200px;
	}
	@media (prefers-reduced-motion: reduce) {
		.flipper {
			transition: none;
		}
	}
</style>
