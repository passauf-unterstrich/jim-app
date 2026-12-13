<script lang="ts">
	// Muskel: three places, one tap apart. Body to discover, workout to train,
	// history to see progress.
	import Icon, { type IconName } from './Icon.svelte';
	import Account from '#lib/muskel/Account.svelte';
	import BodyView from '#lib/muskel/BodyView.svelte';
	import HistoryView from '#lib/muskel/HistoryView.svelte';
	import WorkoutView from '#lib/muskel/WorkoutView.svelte';
	import { muskel } from '#lib/muskel/store.svelte.ts';
	import { t } from '#lib/i18n.svelte.ts';

	type View = 'body' | 'workout' | 'history';
	const TABS: { id: View; label: [string, string]; icon: IconName }[] = [
		{ id: 'body', label: ['Übungen', 'Exercises'], icon: 'dumbbell' },
		{ id: 'workout', label: ['Workout', 'Workout'], icon: 'today' },
		{ id: 'history', label: ['Verlauf', 'History'], icon: 'chart' }
	];
	let view = $state<View>('body');
	muskel.start();
	// Without an account there are only the exercises; workouts and history need one.
	const member = $derived(!muskel.configured || !!muskel.session);
	const shown = $derived<View>(member ? view : 'body');
</script>

<div class="muskel">
	{#if shown === 'body'}
		<BodyView />
	{:else if shown === 'workout'}
		<WorkoutView />
	{:else}
		<HistoryView />
	{/if}

	{#if muskel.configured}<Account />{/if}

	{#if member}
		<nav aria-label={t('Bereiche', 'Sections')}>
			{#each TABS as tab (tab.id)}
				<button aria-current={shown === tab.id ? 'page' : undefined} onclick={() => (view = tab.id)}>
					<span class="icon">
						<Icon name={tab.icon} size={24} />
						{#if tab.id === 'workout' && muskel.current}<span class="badge"></span>{/if}
					</span>
					<span>{t(...tab.label)}</span>
				</button>
			{/each}
		</nav>
	{/if}
</div>

<style>
	/* One quiet accent, only for progress, done sets and supersets. */
	.muskel {
		--accent: #64d2ff;
		--accent-soft: rgba(100, 210, 255, 0.14);
		display: contents;
	}
	nav {
		position: fixed;
		inset: auto 0 0;
		display: flex;
		justify-content: center;
		padding: 8px 8px calc(6px + var(--safe-bottom));
		background: rgba(0, 0, 0, 0.82);
		backdrop-filter: saturate(180%) blur(20px);
		-webkit-backdrop-filter: saturate(180%) blur(20px);
		border-top: 0.5px solid var(--line);
		z-index: 10;
	}
	nav button {
		flex: 1;
		max-width: 120px;
		display: grid;
		justify-items: center;
		gap: 3px;
		padding: 2px 0;
		font-size: 11px;
		font-weight: 500;
		color: var(--faint);
	}
	nav button[aria-current='page'] {
		color: var(--text);
	}
	.icon {
		position: relative;
		display: grid;
	}
	.badge {
		position: absolute;
		top: -2px;
		right: -6px;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--text);
	}
</style>
