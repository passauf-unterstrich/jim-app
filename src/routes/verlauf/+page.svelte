<script lang="ts">
	import { clock } from '#lib/timers.svelte.ts';
	import { todayISO, training } from '#lib/training.svelte.ts';
	import { painLevel } from '#shared/logic.ts';

	const sessions = $derived(training.sessions.filter((s) => s.finished_at));
	const name = (id: string) => training.lib.get(id)?.name ?? id;
	const date = (iso: string) =>
		new Date(iso).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
	const minutes = (a: string, b: string | null) =>
		b ? Math.round((Date.parse(b) - Date.parse(a)) / 60000) : null;

	// Routines done in the last 14 days, per routine.
	const days = Array.from({ length: 14 }, (_, i) => {
		const d = new Date(Date.now() - (13 - i) * 864e5);
		return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
	});
	const today = todayISO();

	let open = $state<string | null>(null);
	const sets = (id: string) =>
		training.sets.filter((x) => x.session_id === id && (x.reps != null || x.seconds != null));
	const rounds = (id: string) =>
		training.rounds.filter((r) => r.session_id === id).sort((a, b) => a.block - b.block || a.round - b.round);
	const painText = (p: Record<string, number | undefined>) =>
		[
			['elbow', 'Ellbogen'],
			['wrist', 'Handgelenk'],
			['finger', 'Finger']
		]
			.filter(([k]) => p[k] != null)
			.map(([k, l]) => ({ label: l, v: p[k] as number }));
</script>

<svelte:head><title>Verlauf · Jim</title></svelte:head>

<div class="page">
	<header class="page-head">
		<p class="eyebrow">{sessions.length} Einheiten</p>
		<h1>Verlauf</h1>
	</header>

	<section>
		<h3 class="section-title">Routinen, letzte 14 Tage</h3>
		{#each training.plan.routines as r (r.id)}
			<div class="dots-row">
				<span class="small">{r.title}</span>
				<div class="dots">
					{#each days as d (d)}
						<span class="dot" class:on={!!training.checkin(d, r.id)} class:today={d === today} title={d}
						></span>
					{/each}
				</div>
			</div>
		{/each}
	</section>

	<section>
		<h3 class="section-title">Einheiten</h3>
		{#if !sessions.length}
			<p class="small muted">
				Noch keine Einheit. Nach dem ersten Training steht sie hier, egal ob in der App getippt oder mir im
				Chat erzählt.
			</p>
		{:else}
			<div class="list">
				{#each sessions as s (s.id)}
					{@const rs = rounds(s.id)}
					<div>
						<button class="list-item" onclick={() => (open = open === s.id ? null : s.id)}>
							<span class="letter">{s.workout_id}</span>
							<div style="flex:1">
								<div>{s.title || s.workout_id}</div>
								<div class="tiny muted">
									{date(s.started_at)}{minutes(s.started_at, s.finished_at)
										? ` · ${minutes(s.started_at, s.finished_at)} min`
										: ''}{s.effort ? ` · Anstrengung ${s.effort}` : ''}{s.source === 'chat'
										? ' · aus dem Chat'
										: ''}
								</div>
							</div>
							{#if rs.length}
								<span class="tiny muted num">
									{rs.map((r) => (r.finished_s == null ? '–' : clock(r.finished_s))).join(' ')}
								</span>
							{/if}
						</button>
						{#if open === s.id}
							<div class="detail small">
								{#each sets(s.id) as x (x.id)}
									<div class="spread">
										<span>{name(x.exercise)}</span>
										<span class="muted num">
											{x.weight != null ? `${x.weight} kg · ` : ''}{x.reps != null
												? `${x.reps}`
												: `${x.seconds} s`}
										</span>
									</div>
								{/each}
								{#if painText(s.pain_after).length}
									<div class="row pain">
										{#each painText(s.pain_after) as p (p.label)}
											<span class={painLevel(p.v)}>{p.label} {p.v}</span>
										{/each}
									</div>
								{/if}
								{#if s.note}<p class="muted">{s.note}</p>{/if}
							</div>
						{/if}
					</div>
				{/each}
			</div>
		{/if}
	</section>

	{#if training.measurements.length}
		<section>
			<h3 class="section-title">Tests und Gewicht</h3>
			<div class="list">
				{#each training.measurements.slice(0, 20) as m (m.id)}
					<div class="list-item small">
						<span style="flex:1">{m.test}</span>
						<span class="num">{m.value} {m.unit}</span>
						<span class="tiny muted">
							{new Date(m.taken_on).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })}
						</span>
					</div>
				{/each}
			</div>
		</section>
	{/if}
</div>

<style>
	.dots-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 8px 0;
	}
	.dots {
		display: flex;
		gap: 5px;
	}
	.dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: var(--fill-strong);
	}
	.dot.on {
		background: var(--text);
	}
	.dot.today {
		outline: 1px solid var(--muted);
		outline-offset: 2px;
	}
	.letter {
		font-size: 20px;
		font-weight: 700;
		min-width: 1.3em;
	}
	.detail {
		display: grid;
		gap: 6px;
		padding: 0 0 16px 2em;
	}
	.pain {
		gap: 12px;
	}
	.yellow {
		color: var(--yellow);
	}
	.red {
		color: var(--red);
	}
</style>
