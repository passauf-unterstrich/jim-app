<script lang="ts">
	// Compact number with minus and plus. Big targets, small footprint.
	import Icon from '#lib/components/Icon.svelte';

	let {
		value = $bindable(),
		step = 1,
		min = 0,
		unit = '',
		label,
		onchange
	}: {
		value: number | undefined;
		step?: number;
		min?: number;
		unit?: string;
		label: string;
		onchange?: () => void;
	} = $props();

	const fmt = (v: number | undefined) =>
		v == null ? '–' : String(Math.round(v * 100) / 100).replace('.', ',');
	function change(by: number) {
		value = Math.max(min, Math.round(((value ?? 0) + by) * 100) / 100);
		onchange?.();
	}
</script>

<div class="stepper" role="group" aria-label={label}>
	<button class="icon-btn" aria-label="{label} weniger" onclick={() => change(-step)}>
		<Icon name="minus" size={18} />
	</button>
	<span class="v num">{fmt(value)}<small>{unit}</small></span>
	<button class="icon-btn" aria-label="{label} mehr" onclick={() => change(step)}>
		<Icon name="plus" size={18} />
	</button>
</div>

<style>
	.stepper {
		display: flex;
		align-items: center;
	}
	.icon-btn {
		width: 30px;
		height: 36px;
	}
	.v {
		min-width: 2.9em;
		text-align: center;
		font-size: 16px;
		font-weight: 600;
	}
	small {
		font-size: 12px;
		font-weight: 400;
		color: var(--muted);
		margin-left: 2px;
	}
</style>
