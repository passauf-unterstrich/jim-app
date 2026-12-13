<script lang="ts">
	// Muskel · Workout: roll a workout from a split, then shape it. Tiles with
	// pictures, supersets with one tap, sets/reps/weight with plus and minus.
	import { REGIONS, type ExerciseT, type MuscleId } from '#shared/schema.ts';
	import { library } from '#lib/library.ts';
	import { dayLabel, dec, i18n, localize, regionLabel, t } from '#lib/i18n.svelte.ts';
	import ExerciseCard from '#lib/components/ExerciseCard.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Sheet from '#lib/components/Sheet.svelte';
	import Thumb from '#lib/components/Thumb.svelte';
	import { DURATIONS, exercisesFor, generate, reroll, SPLITS } from './generator.ts';
	import Guided from './Guided.svelte';
	import SetTimer from './SetTimer.svelte';
	import Stepper from './Stepper.svelte';
	import { muskel, type Item } from './store.svelte.ts';

	const lib = [...library.values()];
	const ex = (id: string) => localize(library.get(id)!);

	// ------------------------------------------------------------ generator
	let splitId = $state('ppl');
	let dayId = $state('push');
	let minutes = $state<number>(60);
	let free = $state<string[]>([]);
	const split = $derived(SPLITS.find((s) => s.id === splitId));
	const day = $derived(split?.days.find((d) => d.id === dayId) ?? split?.days[0]);

	function pickSplit(id: string) {
		splitId = id;
		dayId = SPLITS.find((s) => s.id === id)?.days[0].id ?? '';
	}

	function roll() {
		const seed = Math.floor(Math.random() * 1e9);
		if (splitId === 'free') {
			const muscles = REGIONS.filter((r) => free.includes(r.id)).flatMap((r) => r.parts.map((p) => p.id));
			if (!muscles.length) return;
			const title = REGIONS.filter((r) => free.includes(r.id))
				.map((r) => r.label)
				.join(' & ');
			muskel.create(title, generate(lib, muscles as MuscleId[], exercisesFor(minutes), seed));
		} else if (day) {
			muskel.create(day.label, generate(lib, day.muscles, exercisesFor(minutes), seed));
		}
	}

	// ------------------------------------------------------------ editing
	let open = $state<string | null>(null);
	const w = $derived(muskel.current);

	const stepOf = (e: ExerciseT) => e.increment ?? 2.5;
	function summary(item: Item) {
		const s = item.sets[0];
		const amount = s.seconds ? `${s.seconds} s` : `${s.reps ?? '–'}`;
		const kg = s.weight ? ` · ${dec(s.weight)} kg` : '';
		return `${item.sets.length} × ${amount}${kg}`;
	}
	function lastText(item: Item) {
		const last = muskel.lastSets(item.exercise);
		if (!last?.length) return '';
		const best = last.reduce((a, b) => ((b.weight ?? 0) > (a.weight ?? 0) ? b : a));
		const amount = best.seconds ? `${best.seconds} s` : `${best.reps}`;
		return `${t('Letztes Mal', 'Last time')} ${last.length} × ${amount}${best.weight ? ` · ${dec(best.weight)} kg` : ''}`;
	}
	const doneCount = $derived(w ? w.items.reduce((n, i) => n + i.sets.filter((s) => s.done).length, 0) : 0);
	const allSets = $derived(w ? w.items.reduce((n, i) => n + i.sets.length, 0) : 0);

	function rerollAt(i: number) {
		const items = w?.items;
		if (!items) return;
		const next = reroll(
			lib,
			ex(items[i].exercise),
			items.map((x) => x.exercise),
			Math.floor(Math.random() * 1e9)
		);
		if (next) muskel.replace(i, next);
	}

	// ------------------------------------------------------------ add exercise
	let adding = $state(false);
	let query = $state('');
	const found = $derived(
		lib
			.map((e) => localize(e))
			.filter((e) => !query || `${e.name} ${e.idea}`.toLowerCase().includes(query.toLowerCase()))
			.sort((a, b) => a.name.localeCompare(b.name, i18n.lang))
			.slice(0, 60)
	);

	let info = $state<ExerciseT | null>(null);
	let infoOpen = $state(false);
	let confirmEnd = $state(false);
	let guided = $state(false);

	const kg = (v?: number) => (v == null ? '–' : dec(v));
	const isDone = (item: Item) => item.sets.every((s) => s.done);
	/** Position of an item inside its superset: none, first, middle or last. */
	function groupPos(i: number): '' | 'first' | 'mid' | 'last' {
		const items = w?.items ?? [];
		const g = items[i]?.group;
		if (!g) return '';
		const prev = items[i - 1]?.group === g;
		const next = items[i + 1]?.group === g;
		return prev && next ? 'mid' : prev ? 'last' : next ? 'first' : '';
	}
</script>

{#if w && guided}
	<Guided onclose={() => (guided = false)} />
{:else}
	<div class="page">
		{#if !w}
			<header class="page-head">
				<h1>Workout</h1>
			</header>

			<section class="stack">
				<h3 class="section-title">Split</h3>
				<div class="chips">
					{#each SPLITS as s (s.id)}
						<button class="chip-btn" aria-pressed={splitId === s.id} onclick={() => pickSplit(s.id)}>
							{dayLabel(s.label)}
						</button>
					{/each}
					<button class="chip-btn" aria-pressed={splitId === 'free'} onclick={() => (splitId = 'free')}>
						{t('Frei', 'Free')}
					</button>
				</div>
			</section>

			{#if splitId === 'free'}
				<section class="stack">
					<h3 class="section-title">{t('Muskeln', 'Muscles')}</h3>
					<div class="chips">
						{#each REGIONS as r (r.id)}
							<button
								class="chip-btn"
								aria-pressed={free.includes(r.id)}
								onclick={() =>
									(free = free.includes(r.id) ? free.filter((x) => x !== r.id) : [...free, r.id])}
							>
								{regionLabel(r)}
							</button>
						{/each}
					</div>
				</section>
			{:else if split && split.days.length > 1}
				<section class="stack">
					<h3 class="section-title">{t('Heute', 'Today')}</h3>
					<div class="chips">
						{#each split.days as d (d.id)}
							<button class="chip-btn" aria-pressed={day?.id === d.id} onclick={() => (dayId = d.id)}>
								{dayLabel(d.label)}
							</button>
						{/each}
					</div>
				</section>
			{/if}

			<section class="stack">
				<h3 class="section-title">{t('Dauer', 'Duration')}</h3>
				<div class="segmented" role="group" aria-label={t('Dauer', 'Duration')}>
					{#each DURATIONS as m (m)}
						<button aria-pressed={minutes === m} onclick={() => (minutes = m)}>{m} min</button>
					{/each}
				</div>
			</section>

			<button class="btn primary big block" disabled={splitId === 'free' && !free.length} onclick={roll}>
				<Icon name="dice" />
				{t('Workout würfeln', 'Roll a workout')}
			</button>
			<button class="quiet" onclick={() => muskel.create('Workout', [])}>
				{t('Leer starten', 'Start empty')}
			</button>
		{:else}
			<header class="head-w">
				<h1>{dayLabel(w.title)}</h1>
				<div class="progress" aria-label="{doneCount} / {allSets}">
					<span style="width:{allSets ? (doneCount / allSets) * 100 : 0}%"></span>
				</div>
				<p class="tiny faint num">{doneCount} / {allSets} {t('Sätze', 'sets')}</p>
			</header>
			{#if w.items.length}
				<button class="btn primary block start" onclick={() => (guided = true)}>
					<Icon name="play" size={18} />
					{doneCount ? t('Weiter', 'Continue') : 'Start'}
				</button>
			{/if}

			<ol class="items">
				{#each w.items as item, i (item.key)}
					{@const e = ex(item.exercise)}
					{@const pos = groupPos(i)}
					{@const linkedNext = pos === 'first' || pos === 'mid'}
					<li class="item {pos ? `ss-${pos}` : ''}" class:done={isDone(item)}>
						{#if pos === 'first'}<span class="ss-label">{t('Supersatz', 'Superset')}</span>{/if}
						<button
							class="row-head"
							onclick={() => (open = open === item.key ? null : item.key)}
							aria-expanded={open === item.key}
						>
							<span class="pic"><Thumb id={e.id} photo={e.photo} /></span>
							<span class="txt">
								<span class="name">{e.name}</span>
								<span class="meta num">{summary(item)}</span>
								{#if lastText(item)}
									<span class="last num">
										{lastText(item)}{#if muskel.stepUp(e)}<span class="up">+{kg(stepOf(e))} kg</span>{/if}
									</span>
								{/if}
							</span>
							<span class="ticks" aria-hidden="true">
								{#each item.sets as s, k (k)}<span class="dot" class:on={s.done}></span>{/each}
							</span>
						</button>

						{#if open === item.key}
							<div class="editor">
								{#if e.kind === 'time'}
									{@const next = item.sets.findIndex((x) => !x.done)}
									{@const target = item.sets[next === -1 ? item.sets.length - 1 : next]}
									<SetTimer
										seconds={target.seconds ?? 40}
										onfinish={() => {
											if (next !== -1) item.sets[next].done = true;
											muskel.touch();
										}}
									/>
								{/if}
								{#each item.sets as s, k (k)}
									<div class="set" class:on={s.done}>
										<span class="idx num">{k + 1}</span>
										{#if s.seconds != null && s.reps == null}
											<Stepper
												label={t('Sekunden', 'Seconds')}
												bind:value={s.seconds}
												step={5}
												unit="s"
												onchange={() => muskel.touch()}
											/>
										{:else}
											<Stepper
												label={t('Wiederholungen', 'Reps')}
												bind:value={s.reps}
												unit="×"
												onchange={() => muskel.touch()}
											/>
										{/if}
										{#if e.load}
											<Stepper
												label={t('Gewicht', 'Weight')}
												bind:value={s.weight}
												step={stepOf(e)}
												unit="kg"
												onchange={() => muskel.touch()}
											/>
										{/if}
										<button
											class="check"
											class:on={s.done}
											aria-label="{t('Satz', 'Set')} {k + 1} ✓"
											aria-pressed={s.done}
											onclick={() => ((s.done = !s.done), muskel.touch())}
										>
											<Icon name="check" size={18} />
										</button>
									</div>
								{/each}
								<div class="tools">
									<div class="sets-count">
										<button
											aria-label={t('Satz weniger', 'One set less')}
											onclick={() => muskel.setCount(i, item.sets.length - 1)}
										>
											<Icon name="minus" size={16} />
										</button>
										<span class="tiny num">{item.sets.length} {t('Sätze', 'sets')}</span>
										<button
											aria-label={t('Satz mehr', 'One set more')}
											onclick={() => muskel.setCount(i, item.sets.length + 1)}
										>
											<Icon name="plus" size={16} />
										</button>
									</div>
									<span class="spacer"></span>
									<button aria-label={t('Neu würfeln', 'Reroll')} onclick={() => rerollAt(i)}>
										<Icon name="dice" size={18} />
									</button>
									<button
										aria-label={t('Anleitung', 'How to')}
										onclick={() => ((info = e), (infoOpen = true))}
									>
										<Icon name="info" size={18} />
									</button>
									<button
										aria-label={t('Nach oben', 'Move up')}
										disabled={i === 0}
										onclick={() => muskel.move(i, -1)}
									>
										<Icon name="up" size={18} />
									</button>
									<button
										aria-label={t('Nach unten', 'Move down')}
										disabled={i === w.items.length - 1}
										onclick={() => muskel.move(i, 1)}
									>
										<Icon name="down" size={18} />
									</button>
									<button aria-label={t('Entfernen', 'Remove')} onclick={() => muskel.remove(i)}>
										<Icon name="trash" size={18} />
									</button>
								</div>
							</div>
						{/if}

						{#if i < w.items.length - 1}
							<button
								class="joint"
								class:on={linkedNext}
								aria-label={linkedNext
									? t('Supersatz lösen', 'Split superset')
									: t(
											'Mit der nächsten Übung zum Supersatz verbinden',
											'Make a superset with the next exercise'
										)}
								onclick={() => muskel.toggleSuperset(i)}
							>
								<Icon name="link" size={14} />
							</button>
						{/if}
					</li>
				{/each}
			</ol>

			<button class="quiet" onclick={() => (adding = true)}>
				<Icon name="plus" size={18} />
				{t('Übung', 'Exercise')}
			</button>
			{#if confirmEnd}
				<div class="stack">
					<button class="btn primary big block" onclick={() => ((confirmEnd = false), muskel.finish())}>
						{t('Speichern', 'Save')}
					</button>
					<div class="row end-row">
						<button class="quiet" onclick={() => (confirmEnd = false)}>
							{t('Weiter trainieren', 'Keep training')}
						</button>
						<button class="quiet danger" onclick={() => ((confirmEnd = false), muskel.discard())}>
							{t('Verwerfen', 'Discard')}
						</button>
					</div>
				</div>
			{:else}
				<button class="btn block" onclick={() => (confirmEnd = true)}>
					{t('Workout beenden', 'Finish workout')}
				</button>
			{/if}
		{/if}
	</div>
{/if}

<Sheet bind:open={adding} title={t('Übung hinzufügen', 'Add exercise')}>
	<div class="stack">
		<input
			id="muskel-add-search"
			class="input"
			type="search"
			placeholder={t('Suchen', 'Search')}
			bind:value={query}
		/>
		<div class="list">
			{#each found as e (e.id)}
				<button class="list-item" onclick={() => (muskel.add(e), (adding = false), (query = ''))}>
					<Thumb id={e.id} photo={e.photo} />
					<span style="flex:1; min-width:0">{e.name}</span>
					<Icon name="plus" size={18} />
				</button>
			{/each}
		</div>
	</div>
</Sheet>

<Sheet bind:open={infoOpen} title={info?.name ?? ''}>
	{#if info}<ExerciseCard ex={info} />{/if}
</Sheet>

<style>
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.chip-btn {
		border: 0.5px solid var(--line);
		border-radius: 999px;
		padding: 9px 14px;
		font-size: 15px;
	}
	.chip-btn[aria-pressed='true'] {
		background: var(--text);
		color: var(--bg);
		border-color: var(--text);
	}
	.quiet {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		min-height: 44px;
		color: var(--muted);
		font-size: 15px;
	}
	.quiet.danger {
		color: var(--red);
	}
	.end-row {
		justify-content: space-between;
	}

	/* ---------------- workout header */
	.head-w {
		display: grid;
		gap: 8px;
		padding-top: 12px;
	}
	.head-w h1 {
		font-size: 28px;
	}
	.start {
		background: var(--accent-soft);
		border-color: transparent;
		color: var(--accent);
	}
	.progress {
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

	/* ---------------- list */
	.items {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
	}
	.item {
		position: relative;
		padding: 0 0 0 0;
	}
	/* Supersets: a thin accent rail on the left that joins the rows. */
	.item.ss-first,
	.item.ss-mid,
	.item.ss-last {
		padding-left: 14px;
	}
	.item.ss-first::before,
	.item.ss-mid::before,
	.item.ss-last::before {
		content: '';
		position: absolute;
		left: 0;
		width: 2px;
		border-radius: 1px;
		background: var(--accent);
		top: 0;
		bottom: 0;
	}
	.item.ss-first::before {
		top: 28px;
	}
	.item.ss-last::before {
		bottom: calc(100% - 44px);
	}
	.ss-label {
		display: block;
		padding-top: 10px;
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--accent);
	}
	.row-head {
		display: flex;
		align-items: center;
		gap: 12px;
		width: 100%;
		padding: 9px 0;
		text-align: left;
	}
	.pic {
		flex: none;
	}
	.pic :global(.thumb) {
		width: 60px;
		height: 45px;
		border-radius: 10px;
	}
	.item.done .pic {
		opacity: 0.5;
	}
	.txt {
		flex: 1;
		min-width: 0;
		display: grid;
		gap: 3px;
	}
	.name {
		font-size: 15px;
		font-weight: 500;
		line-height: 1.25;
	}
	.meta {
		font-size: 13px;
		color: var(--muted);
	}
	.last {
		font-size: 11px;
		color: var(--faint);
	}
	.up {
		margin-left: 6px;
		padding: 1px 6px;
		border-radius: 999px;
		background: var(--accent-soft);
		color: var(--accent);
		font-weight: 600;
	}
	.ticks {
		display: flex;
		gap: 4px;
		flex: none;
	}
	.dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--fill-strong);
		transition: background 0.2s ease;
	}
	.dot.on {
		background: var(--accent);
	}

	/* The joint between two rows: a hairline with a small link in the middle. */
	.joint {
		position: relative;
		display: grid;
		place-items: center;
		width: 100%;
		height: 22px;
		color: var(--faint);
	}
	.joint::before {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		top: 50%;
		height: 0.5px;
		background: var(--line);
	}
	.joint :global(svg) {
		position: relative;
		background: var(--bg);
		padding: 0 8px;
		box-sizing: content-box;
	}
	.joint.on {
		color: var(--accent);
	}
	.joint.on::before {
		opacity: 0;
	}

	/* ---------------- editor */
	.editor {
		display: grid;
		gap: 2px;
		padding: 0 0 12px;
	}
	.set {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-width: 0;
		padding: 2px 0;
	}
	.idx {
		width: 1.4em;
		font-size: 13px;
		color: var(--faint);
	}
	.set.on :global(.v) {
		color: var(--muted);
	}
	.check {
		width: 34px;
		height: 34px;
		flex: none;
		border-radius: 50%;
		border: 1px solid var(--line);
		display: grid;
		place-items: center;
		color: transparent;
		transition:
			background 0.2s ease,
			color 0.2s ease;
	}
	.check.on {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--bg);
	}
	.tools {
		display: flex;
		align-items: center;
		gap: 2px;
		padding-top: 8px;
		color: var(--muted);
	}
	.tools button {
		width: 38px;
		height: 38px;
		display: grid;
		place-items: center;
		border-radius: 10px;
	}
	.tools button:active {
		background: var(--fill);
	}
	.tools button:disabled {
		opacity: 0.3;
	}
	.sets-count {
		display: flex;
		align-items: center;
		gap: 2px;
	}
	.sets-count span {
		min-width: 4.5em;
		text-align: center;
	}
	.spacer {
		flex: 1;
	}
</style>
