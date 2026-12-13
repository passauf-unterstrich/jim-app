<script lang="ts">
	// Muskel · Workout: roll a workout from a split, then shape it. Tiles with
	// pictures, supersets with one tap, sets/reps/weight with plus and minus.
	import { REGIONS, type ExerciseT, type MuscleId } from '#shared/schema.ts';
	import { library } from '#lib/library.ts';
	import ExerciseCard from '#lib/components/ExerciseCard.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Sheet from '#lib/components/Sheet.svelte';
	import Thumb from '#lib/components/Thumb.svelte';
	import { DURATIONS, exercisesFor, generate, reroll, SPLITS } from './generator.ts';
	import SetTimer from './SetTimer.svelte';
	import Stepper from './Stepper.svelte';
	import { muskel, type Item } from './store.svelte.ts';

	const lib = [...library.values()];
	const ex = (id: string) => library.get(id)!;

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
		const kg = s.weight ? ` · ${String(s.weight).replace('.', ',')} kg` : '';
		return `${item.sets.length} × ${amount}${kg}`;
	}
	function lastText(item: Item) {
		const last = muskel.lastSets(item.exercise);
		if (!last?.length) return '';
		const best = last.reduce((a, b) => ((b.weight ?? 0) > (a.weight ?? 0) ? b : a));
		const amount = best.seconds ? `${best.seconds} s` : `${best.reps}`;
		return `Letztes Mal ${last.length} × ${amount}${best.weight ? ` · ${String(best.weight).replace('.', ',')} kg` : ''}`;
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
			.filter((e) => !query || `${e.name} ${e.idea}`.toLowerCase().includes(query.toLowerCase()))
			.sort((a, b) => a.name.localeCompare(b.name, 'de'))
			.slice(0, 60)
	);

	let info = $state<ExerciseT | null>(null);
	let infoOpen = $state(false);
	let confirmEnd = $state(false);
</script>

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
						{s.label}
					</button>
				{/each}
				<button class="chip-btn" aria-pressed={splitId === 'free'} onclick={() => (splitId = 'free')}>
					Frei
				</button>
			</div>
		</section>

		{#if splitId === 'free'}
			<section class="stack">
				<h3 class="section-title">Muskeln</h3>
				<div class="chips">
					{#each REGIONS as r (r.id)}
						<button
							class="chip-btn"
							aria-pressed={free.includes(r.id)}
							onclick={() => (free = free.includes(r.id) ? free.filter((x) => x !== r.id) : [...free, r.id])}
						>
							{r.label}
						</button>
					{/each}
				</div>
			</section>
		{:else if split && split.days.length > 1}
			<section class="stack">
				<h3 class="section-title">Heute</h3>
				<div class="chips">
					{#each split.days as d (d.id)}
						<button class="chip-btn" aria-pressed={day?.id === d.id} onclick={() => (dayId = d.id)}>
							{d.label}
						</button>
					{/each}
				</div>
			</section>
		{/if}

		<section class="stack">
			<h3 class="section-title">Dauer</h3>
			<div class="segmented" role="group" aria-label="Dauer">
				{#each DURATIONS as m (m)}
					<button aria-pressed={minutes === m} onclick={() => (minutes = m)}>{m} min</button>
				{/each}
			</div>
		</section>

		<button class="btn primary big block" disabled={splitId === 'free' && !free.length} onclick={roll}>
			Workout würfeln
		</button>
		<button class="btn block" onclick={() => muskel.create('Workout', [])}>Leer starten</button>
	{:else}
		<header class="page-head">
			<p class="eyebrow num">{doneCount} von {allSets} Sätzen</p>
			<h1>{w.title}</h1>
		</header>

		<div class="items">
			{#each w.items as item, i (item.key)}
				{@const e = ex(item.exercise)}
				{@const grouped = !!item.group}
				{@const linkedNext = !!item.group && w.items[i + 1]?.group === item.group}
				<article class="item" class:grouped class:open={open === item.key}>
					<button
						class="head"
						onclick={() => (open = open === item.key ? null : item.key)}
						aria-expanded={open === item.key}
					>
						<Thumb id={e.id} photo={e.photo} />
						<span class="txt">
							<span class="name">{e.name}</span>
							<span class="tiny muted num">{summary(item)}</span>
							{#if lastText(item)}
								<span class="tiny faint num">
									{lastText(item)}{#if muskel.stepUp(e)}<span class="up">
											+{String(stepOf(e)).replace('.', ',')} kg
										</span>{/if}
								</span>
							{/if}
						</span>
						<span class="ticks" aria-hidden="true">
							{#each item.sets as s, k (k)}<span class="dot" class:on={s.done}></span>{/each}
						</span>
					</button>

					{#if open === item.key}
						<div class="sets">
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
								<div class="set">
									<span class="faint num idx">{k + 1}</span>
									{#if s.seconds != null && s.reps == null}
										<Stepper
											label="Sekunden"
											bind:value={s.seconds}
											step={5}
											unit="s"
											onchange={() => muskel.touch()}
										/>
									{:else}
										<Stepper label="Wiederholungen" bind:value={s.reps} onchange={() => muskel.touch()} />
									{/if}
									{#if e.load}
										<Stepper
											label="Gewicht"
											bind:value={s.weight}
											step={stepOf(e)}
											unit="kg"
											onchange={() => muskel.touch()}
										/>
									{/if}
									<button
										class="check"
										class:on={s.done}
										aria-label="Satz {k + 1} erledigt"
										aria-pressed={s.done}
										onclick={() => ((s.done = !s.done), muskel.touch())}
									>
										{#if s.done}<Icon name="check" size={18} />{/if}
									</button>
								</div>
							{/each}
							<div class="row tools">
								<button class="btn small" onclick={() => muskel.setCount(i, item.sets.length - 1)}>
									<Icon name="minus" size={16} /> Satz
								</button>
								<button class="btn small" onclick={() => muskel.setCount(i, item.sets.length + 1)}>
									<Icon name="plus" size={16} /> Satz
								</button>
								<button class="btn small" onclick={() => rerollAt(i)}>Würfeln</button>
								<button class="btn small" onclick={() => ((info = e), (infoOpen = true))}>
									<Icon name="info" size={16} />
								</button>
								<button
									class="btn small"
									onclick={() => muskel.move(i, -1)}
									aria-label="Nach oben"
									disabled={i === 0}
								>
									↑
								</button>
								<button
									class="btn small"
									onclick={() => muskel.move(i, 1)}
									aria-label="Nach unten"
									disabled={i === w.items.length - 1}
								>
									↓
								</button>
								<button class="btn small" onclick={() => muskel.remove(i)}>
									<Icon name="close" size={16} />
								</button>
							</div>
						</div>
					{/if}
				</article>

				{#if i < w.items.length - 1}
					<button class="link" class:on={linkedNext} onclick={() => muskel.toggleSuperset(i)}>
						<span class="line"></span>
						<span class="tiny">{linkedNext ? 'Supersatz' : 'verbinden'}</span>
						<span class="line"></span>
					</button>
				{/if}
			{/each}
		</div>

		<button class="btn block" onclick={() => (adding = true)}><Icon name="plus" /> Übung hinzufügen</button>
		{#if confirmEnd}
			<div class="stack">
				<button class="btn primary big block" onclick={() => ((confirmEnd = false), muskel.finish())}>
					Speichern und beenden
				</button>
				<button class="btn block" onclick={() => ((confirmEnd = false), muskel.discard())}>Verwerfen</button>
				<button class="btn block" onclick={() => (confirmEnd = false)}>Weiter trainieren</button>
			</div>
		{:else}
			<button class="btn primary big block" onclick={() => (confirmEnd = true)}>Workout beenden</button>
		{/if}
	{/if}
</div>

<Sheet bind:open={adding} title="Übung hinzufügen">
	<div class="stack">
		<input class="input" type="search" placeholder="Suchen" bind:value={query} />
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
	.items {
		display: grid;
	}
	.item {
		border: 0.5px solid var(--line);
		border-radius: 14px;
		overflow: hidden;
	}
	.item.grouped {
		border-color: var(--muted);
	}
	.head {
		display: flex;
		align-items: center;
		gap: 12px;
		width: 100%;
		padding: 10px;
		text-align: left;
	}
	.txt {
		flex: 1;
		min-width: 0;
		display: grid;
		gap: 2px;
	}
	.name {
		font-weight: 500;
	}
	.up {
		margin-left: 6px;
		color: var(--text);
		font-weight: 600;
	}
	.ticks {
		display: flex;
		gap: 3px;
		flex: none;
	}
	.dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--fill-strong);
	}
	.dot.on {
		background: var(--text);
	}
	.sets {
		display: grid;
		gap: 6px;
		padding: 4px 10px 12px;
		border-top: 0.5px solid var(--line);
	}
	.set {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0;
		min-width: 0;
	}
	.idx {
		width: 1.2em;
	}
	.check {
		width: 36px;
		height: 36px;
		flex: none;
		border-radius: 50%;
		border: 1.5px solid var(--faint);
		display: grid;
		place-items: center;
	}
	.check.on {
		background: var(--text);
		border-color: var(--text);
		color: var(--bg);
	}
	.tools {
		flex-wrap: wrap;
		gap: 6px;
		padding-top: 6px;
	}
	.link {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 0;
		color: var(--faint);
	}
	.link .line {
		flex: 1;
		height: 0.5px;
		background: var(--line);
	}
	.link.on {
		color: var(--text);
	}
	.link.on .line {
		background: var(--muted);
	}
</style>
