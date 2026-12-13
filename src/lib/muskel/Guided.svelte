<script lang="ts">
	// Step by step through the workout: one set at a time. Supersets alternate
	// (A1, B1, A2, B2 …). Check the set or let the clock run, and the next one comes.
	import { library } from '#lib/library.ts';
	import { dec, localize, t } from '#lib/i18n.svelte.ts';
	import Icon from '#lib/components/Icon.svelte';
	import Photos from '#lib/components/Photos.svelte';
	import { ding, unlockSound } from '#lib/sound.ts';
	import SetTimer from './SetTimer.svelte';
	import Stepper from './Stepper.svelte';
	import { muskel } from './store.svelte.ts';

	let { onclose }: { onclose: () => void } = $props();

	type Step = { item: number; set: number };
	const w = $derived(muskel.current);

	/** All sets in training order; superset partners take turns. */
	const steps = $derived.by(() => {
		const items = w?.items ?? [];
		const out: Step[] = [];
		let i = 0;
		while (i < items.length) {
			const g = items[i].group;
			let j = i + 1;
			if (g) while (j < items.length && items[j].group === g) j++;
			const block = Array.from({ length: j - i }, (_, k) => i + k);
			const rounds = Math.max(...block.map((b) => items[b].sets.length));
			for (let r = 0; r < rounds; r++)
				for (const b of block) if (r < items[b].sets.length) out.push({ item: b, set: r });
			i = j;
		}
		return out;
	});

	// Start at the first open set.
	let at = $state(0);
	let started = false;
	$effect(() => {
		if (started || !w) return;
		started = true;
		const first = steps.findIndex((s) => !w.items[s.item].sets[s.set].done);
		at = first === -1 ? 0 : first;
	});

	const step = $derived(steps[at]);
	const item = $derived(step && w ? w.items[step.item] : undefined);
	const set = $derived(item && step ? item.sets[step.set] : undefined);
	const ex = $derived(item ? localize(library.get(item.exercise)) : undefined);
	const partner = $derived.by(() => {
		if (!item?.group || !w) return undefined;
		const other = w.items.find((x) => x.group === item.group && x.key !== item.key);
		return other ? localize(library.get(other.exercise)) : undefined;
	});
	const next = $derived(steps[at + 1]);
	const nextText = $derived.by(() => {
		if (!next || !w) return t('Geschafft', 'Done');
		const it = w.items[next.item];
		const s = it.sets[next.set];
		const e = localize(library.get(it.exercise));
		const amount = s.seconds && s.reps == null ? `${s.seconds} s` : `${s.reps ?? '–'} ×`;
		return `${e?.name} · ${amount}${s.weight ? ` ${dec(s.weight)} kg` : ''}`;
	});
	const doneCount = $derived(steps.filter((s) => w?.items[s.item].sets[s.set].done).length);
	const stepOf = $derived(ex?.increment ?? 2.5);
	const timed = $derived(!!set && set.seconds != null && set.reps == null);

	function complete() {
		if (!set) return;
		unlockSound();
		set.done = true;
		muskel.touch();
		ding();
		if (at < steps.length - 1) at++;
		else onclose();
	}
</script>

{#if w && step && item && set && ex}
	<div class="guided">
		<header class="top">
			<button class="icon-btn" onclick={onclose} aria-label={t('Zur Übersicht', 'Back to overview')}>
				<Icon name="close" size={20} />
			</button>
			<div class="progress"><span style="width:{(doneCount / steps.length) * 100}%"></span></div>
			<span class="tiny faint num">{doneCount}/{steps.length}</span>
		</header>

		{#if ex.photo}<Photos id={ex.id} />{/if}

		<div class="title">
			<p class="tiny label num">
				{t('Satz', 'Set')}
				{step.set + 1}
				{t('von', 'of')}
				{item.sets.length}{#if partner}<span class="ss">
						{` · ${t('Supersatz mit', 'Superset with')} ${partner.name}`}
					</span>{/if}
			</p>
			<h2>{ex.name}</h2>
		</div>

		{#if timed}
			<SetTimer seconds={set.seconds ?? 40} onfinish={complete} />
			<div class="row center">
				<Stepper
					label={t('Sekunden', 'Seconds')}
					bind:value={set.seconds}
					step={5}
					unit="s"
					onchange={() => muskel.touch()}
				/>
			</div>
		{:else}
			<div class="inputs">
				<div class="field-s">
					<span class="tiny faint">{t('Wiederholungen', 'Reps')}</span>
					<Stepper
						label={t('Wiederholungen', 'Reps')}
						bind:value={set.reps}
						onchange={() => muskel.touch()}
					/>
				</div>
				{#if ex.load}
					<div class="field-s">
						<span class="tiny faint">{t('Gewicht', 'Weight')}</span>
						<Stepper
							label={t('Gewicht', 'Weight')}
							bind:value={set.weight}
							step={stepOf}
							unit="kg"
							onchange={() => muskel.touch()}
						/>
					</div>
				{/if}
			</div>
			<button class="done" onclick={complete}>
				<Icon name="check" size={22} />
				{t('Satz erledigt', 'Set done')}
			</button>
		{/if}

		<div class="nav">
			<button class="quiet" disabled={at === 0} onclick={() => at--}>
				<Icon name="back" size={16} />
				{t('Zurück', 'Back')}
			</button>
			<span class="tiny faint next">{t('Danach', 'Next')}: {nextText}</span>
			<button class="quiet" disabled={at >= steps.length - 1} onclick={() => at++}>
				{t('Weiter', 'Next')}
				<Icon name="chevron" size={16} />
			</button>
		</div>
	</div>
{/if}

<style>
	.guided {
		max-width: 560px;
		margin: 0 auto;
		padding: calc(12px + var(--safe-top)) max(16px, env(safe-area-inset-left, 0px))
			calc(110px + var(--safe-bottom)) max(16px, env(safe-area-inset-right, 0px));
		display: grid;
		gap: 18px;
	}
	.top {
		display: flex;
		align-items: center;
		gap: 12px;
		padding-right: 44px;
	}
	.progress {
		flex: 1;
		height: 3px;
		border-radius: 2px;
		background: var(--line);
		overflow: hidden;
	}
	.progress span {
		display: block;
		height: 100%;
		background: var(--accent);
		transition: width 0.4s ease;
	}
	.title {
		display: grid;
		gap: 4px;
	}
	.label {
		color: var(--muted);
		letter-spacing: 0.02em;
	}
	.ss {
		color: var(--accent);
	}
	h2 {
		font-size: 24px;
		line-height: 1.2;
	}
	.inputs {
		display: flex;
		justify-content: space-around;
		gap: 8px;
	}
	.field-s {
		display: grid;
		justify-items: center;
		gap: 4px;
	}
	.field-s :global(.v) {
		font-size: 26px;
		min-width: 2.6em;
	}
	.center {
		justify-content: center;
	}
	.done {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		min-height: 58px;
		border-radius: 16px;
		background: var(--accent);
		color: #001018;
		font-size: 18px;
		font-weight: 600;
	}
	.done:active {
		transform: scale(0.98);
	}
	.nav {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 8px;
	}
	.next {
		text-align: center;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.quiet {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		min-height: 40px;
		color: var(--muted);
		font-size: 14px;
	}
	.quiet:disabled {
		opacity: 0.3;
	}
</style>
