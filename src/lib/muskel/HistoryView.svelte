<script lang="ts">
	// Muskel · Verlauf: every finished workout, newest first.
	import { library } from '#lib/library.ts';
	import { dayLabel, dec, locale, localize, t } from '#lib/i18n.svelte.ts';
	import Thumb from '#lib/components/Thumb.svelte';
	import { muskel } from './store.svelte.ts';

	let open = $state<string | null>(null);
	const date = (iso: string) =>
		new Date(iso).toLocaleDateString(locale(), { weekday: 'short', day: 'numeric', month: 'short' });
	const minutes = (a: string, b?: string) => (b ? Math.round((Date.parse(b) - Date.parse(a)) / 60000) : null);
	const kg = (v?: number) => (v ? `${dec(v)} kg` : '');
</script>

<div class="page">
	<header class="page-head">
		<p class="eyebrow num">{muskel.history.length} Workouts</p>
		<h1>{t('Verlauf', 'History')}</h1>
	</header>

	{#if !muskel.history.length}
		<p class="muted">
			{t(
				'Noch nichts. Nach dem ersten Workout steht es hier.',
				'Nothing yet. Your first workout will show up here.'
			)}
		</p>
	{:else}
		<div class="list">
			{#each muskel.history as w (w.id)}
				<div>
					<button class="list-item" onclick={() => (open = open === w.id ? null : w.id)}>
						<div style="flex:1; min-width:0">
							<div>{dayLabel(w.title)}</div>
							<div class="tiny muted num">
								{date(w.started_at)}{minutes(w.started_at, w.finished_at)
									? ` · ${minutes(w.started_at, w.finished_at)} min`
									: ''} · {w.items.length}
								{w.items.length === 1 ? t('Übung', 'exercise') : t('Übungen', 'exercises')}
							</div>
						</div>
						{#if muskel.unsynced.includes(w.id)}<span class="tiny faint">
								{t('nur hier', 'this device only')}
							</span>{/if}
					</button>
					{#if open === w.id}
						<div class="detail">
							{#each w.items as it (it.key)}
								{@const e = localize(library.get(it.exercise))}
								{#if e}
									<div class="row">
										<Thumb id={e.id} photo={e.photo} />
										<div style="flex:1; min-width:0">
											<div class="small">{e.name}</div>
											<div class="tiny muted num">
												{it.sets
													.filter((s) => s.done)
													.map(
														(s) =>
															`${s.seconds ? `${s.seconds} s` : s.reps}${s.weight ? ` × ${kg(s.weight)}` : ''}`
													)
													.join(' · ')}
											</div>
										</div>
									</div>
								{/if}
							{/each}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	{/if}
</div>

<style>
	.detail {
		display: grid;
		gap: 10px;
		padding: 0 0 16px;
	}
</style>
