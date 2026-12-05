<script lang="ts">
	// Three joints, 0–10 each. Colour only appears when it means something.
	import type { PainT } from '#shared/schema.ts';
	import { painLevel } from '#shared/logic.ts';

	let { value = $bindable({}) }: { value: PainT } = $props();
	const JOINTS = [
		{ key: 'elbow', label: 'Ellbogen' },
		{ key: 'wrist', label: 'Handgelenk' },
		{ key: 'finger', label: 'Finger' }
	] as const;
	const set = (k: keyof PainT, v: number) => (value = { ...value, [k]: v });
</script>

<div class="pain">
	{#each JOINTS as j (j.key)}
		{@const v = value[j.key]}
		<div class="joint">
			<div class="spread">
				<span class="small">{j.label}</span>
				<span class="num level {painLevel(v)}">{v ?? '–'}</span>
			</div>
			<div class="scale" role="radiogroup" aria-label={j.label}>
				{#each Array.from({ length: 11 }, (_, i) => i) as n (n)}
					<button
						role="radio"
						aria-checked={v === n}
						aria-label={String(n)}
						class:on={v != null && n <= v}
						class:warn={n >= 4}
						class:bad={n >= 6}
						onclick={() => set(j.key, n)}
					></button>
				{/each}
			</div>
		</div>
	{/each}
	<p class="tiny faint">0 = nichts, 3 = spürbar aber okay, ab 6 = Übung tauschen</p>
</div>

<style>
	.pain {
		display: grid;
		gap: 18px;
	}
	.joint {
		display: grid;
		gap: 8px;
	}
	.level {
		font-weight: 600;
		min-width: 2ch;
		text-align: right;
	}
	.level.yellow {
		color: var(--yellow);
	}
	.level.red {
		color: var(--red);
	}
	.scale {
		display: grid;
		grid-template-columns: repeat(11, 1fr);
		gap: 4px;
	}
	.scale button {
		height: 30px;
		border-radius: 6px;
		background: var(--fill);
	}
	.scale button.on {
		background: var(--text);
	}
	.scale button.on.warn {
		background: var(--yellow);
	}
	.scale button.on.bad {
		background: var(--red);
	}
</style>
