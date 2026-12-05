<script lang="ts">
	import { resolve } from '$app/paths';
	import { Plan, type BlockT } from '#shared/schema.ts';
	import { countedSessions } from '#shared/logic.ts';
	import Icon from '#lib/components/Icon.svelte';
	import { training } from '#lib/training.svelte.ts';
	import { notify } from '#lib/toast.svelte.ts';

	const plan = $derived(training.plan);
	const done = $derived(countedSessions(plan, training.sessions));
	const name = (id: string) => training.lib.get(id)?.name ?? id;
	const blockMeta = (b: BlockT) =>
		b.kind === 'backyard'
			? `${b.rounds} Runden à ${Math.round((b.round_s ?? 300) / 60)} min`
			: b.rounds > 1
				? `${b.rounds} Durchgänge${b.rest_s ? `, ${b.rest_s} s Pause` : ''}`
				: '';
	const target = (it: BlockT['items'][number]) =>
		[it.reps, it.seconds ? `${it.seconds} s` : '', it.weight ? `${it.weight} kg` : '']
			.filter(Boolean)
			.join(' · ');

	const AUTHOR = { start: 'Start', app: 'Du', chat: 'Chat' } as const;
	const date = (iso: string) =>
		new Date(iso).toLocaleDateString('de-DE', {
			day: 'numeric',
			month: 'short',
			hour: '2-digit',
			minute: '2-digit'
		});

	function restore(i: number) {
		const v = training.versions[i];
		const p = Plan.safeParse(v.plan);
		if (!p.success) return notify('Diese Version ist ungültig', 'error');
		training.savePlan(p.data, `Zurück zur Version vom ${date(v.created_at)}`);
		notify('Plan zurückgeholt');
	}

	let open = $state<string | null>(null);
</script>

<svelte:head><title>Plan · Jim</title></svelte:head>

<div class="page">
	<header class="page-head">
		<p class="eyebrow">{done} Einheiten erledigt</p>
		<h1>{plan.name}</h1>
		{#if plan.goal}<p class="muted small">{plan.goal}</p>{/if}
	</header>

	<section>
		<h3 class="section-title">Phasen</h3>
		<div class="list">
			{#each plan.phases as p, i (i)}
				{@const from = i === 0 ? 1 : plan.phases[i - 1].until_session + 1}
				{@const now = done + 1 >= from && done + 1 <= p.until_session}
				<div class="list-item phase" class:now>
					<span class="num tiny muted range">{from}–{p.until_session}</span>
					<div>
						<div>{p.name}{now ? ' · jetzt' : ''}</div>
						<div class="tiny muted">{p.focus}</div>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section>
		<h3 class="section-title">Einheiten</h3>
		<div class="list">
			{#each [...plan.workouts, ...(plan.away ? [plan.away] : [])] as w (w.id)}
				<div>
					<button
						class="list-item"
						onclick={() => (open = open === w.id ? null : w.id)}
						aria-expanded={open === w.id}
					>
						<span class="letter">{w.id}</span>
						<div style="flex:1">
							<div>{w.title}</div>
							<div class="tiny muted">{w.subtitle}</div>
						</div>
						<Icon name="chevron" size={16} />
					</button>
					{#if open === w.id}
						<div class="blocks">
							{#each w.blocks as b, bi (bi)}
								<div class="block">
									<div class="spread">
										<span class="small">{b.title}</span>
										<span class="tiny muted">{blockMeta(b)}</span>
									</div>
									{#each b.items as it, ii (ii)}
										<a class="it small" href="{resolve('/uebung')}?id={it.exercise}">
											<span>{name(it.exercise)}</span>
											<span class="muted num">{target(it)}</span>
										</a>
									{/each}
									{#if b.note}<p class="tiny muted">{b.note}</p>{/if}
								</div>
							{/each}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	</section>

	<section>
		<h3 class="section-title">Änderungen</h3>
		{#if training.versions.length}
			<div class="list">
				{#each training.versions.slice(0, 12) as v, i (v.id)}
					<div class="list-item">
						<div style="flex:1">
							<div class="small">{v.reason || 'Ohne Begründung'}</div>
							<div class="tiny muted">
								{AUTHOR[v.author]} · {date(v.created_at)}{i === 0 ? ' · aktiv' : ''}
							</div>
						</div>
						{#if i > 0}
							<button class="btn small" onclick={() => restore(i)}>
								<Icon name="undo" size={16} /> Zurück
							</button>
						{/if}
					</div>
				{/each}
			</div>
		{:else}
			<p class="small muted">
				Noch keine Änderungen. Sag mir im Chat, was sich ändern soll, dann siehst du es hier.
			</p>
		{/if}
	</section>
</div>

<style>
	.range {
		min-width: 3.4em;
	}
	.phase {
		align-items: flex-start;
	}
	.phase.now .range,
	.phase.now div div:first-child {
		color: var(--text);
		font-weight: 600;
	}
	.letter {
		font-size: 22px;
		font-weight: 700;
		min-width: 1.4em;
	}
	button[aria-expanded='true'] :global(svg) {
		transform: rotate(90deg);
	}
	.blocks {
		display: grid;
		gap: 16px;
		padding: 4px 0 18px 2.2em;
	}
	.block {
		display: grid;
		gap: 6px;
	}
	.it {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		color: var(--muted);
		text-decoration: none;
	}
	.it span:first-child {
		color: var(--text);
	}
</style>
