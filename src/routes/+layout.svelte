<script lang="ts">
	import '../app.css';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Icon, { type IconName } from '#lib/components/Icon.svelte';
	import { live } from '#lib/live.svelte.ts';
	import { training } from '#lib/training.svelte.ts';
	import { toast } from '#lib/toast.svelte.ts';
	import { MUSKEL } from '#lib/app-mode.ts';

	let { children } = $props();

	const PUBLIC = ['/login', '/oauth/consent'];
	const FULLSCREEN = ['/einheit', '/routine'];
	const TABS: {
		href: '/' | '/plan' | '/uebungen' | '/verlauf' | '/profil';
		label: string;
		icon: IconName;
	}[] = [
		{ href: '/', label: 'Heute', icon: 'today' },
		{ href: '/plan', label: 'Plan', icon: 'plan' },
		{ href: '/uebungen', label: 'Übungen', icon: 'dumbbell' },
		{ href: '/verlauf', label: 'Verlauf', icon: 'chart' },
		{ href: '/profil', label: 'Profil', icon: 'person' }
	];

	const route = $derived(page.route.id ?? '/');
	const isPublic = $derived(PUBLIC.includes(route));
	const fullscreen = $derived(FULLSCREEN.includes(route));
	const signedIn = $derived(!!training.session || training.local);

	if (!MUSKEL) {
		training.start();
		live.restore();
	}

	$effect(() => {
		if (!MUSKEL && training.ready && !signedIn && !isPublic) {
			const here = page.url.pathname.slice(resolve('/').length - 1) + page.url.search;
			goto(`${resolve('/login')}?redirect=${encodeURIComponent(here)}`, { replaceState: true });
		}
	});
</script>

{#if MUSKEL || isPublic}
	{@render children()}
{:else if signedIn && training.loaded}
	<main>{@render children()}</main>
	{#if !fullscreen}
		{#if live.s}
			<a class="resume" href={resolve(live.s.kind === 'workout' ? '/einheit' : '/routine')}>
				<Icon name="play" size={16} />
				<span>{live.s.workout.title} läuft</span>
			</a>
		{/if}
		<nav aria-label="Bereiche">
			{#each TABS as tab (tab.href)}
				<a href={resolve(tab.href)} aria-current={route === tab.href ? 'page' : undefined}>
					<Icon name={tab.icon} size={24} />
					<span>{tab.label}</span>
				</a>
			{/each}
		</nav>
	{/if}
{:else}
	<div class="loading" aria-live="polite"><span class="spinner"></span></div>
{/if}

{#if toast.text}
	<div class="toast" class:error={toast.tone === 'error'} role="status">{toast.text}</div>
{/if}

<style>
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
	nav a {
		flex: 1;
		max-width: 110px;
		display: grid;
		justify-items: center;
		gap: 3px;
		padding: 2px 0;
		font-size: 11px;
		font-weight: 500;
		color: var(--faint);
		text-decoration: none;
	}
	nav a[aria-current='page'] {
		color: var(--text);
	}
	.resume {
		position: fixed;
		left: 50%;
		transform: translateX(-50%);
		bottom: calc(74px + var(--safe-bottom));
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 10px 16px;
		border-radius: 999px;
		background: var(--text);
		color: var(--bg);
		font-size: 15px;
		font-weight: 600;
		text-decoration: none;
		z-index: 11;
		white-space: nowrap;
	}
	.loading {
		min-height: 100dvh;
		display: grid;
		place-items: center;
	}
	.spinner {
		width: 26px;
		height: 26px;
		border-radius: 50%;
		border: 2px solid var(--line);
		border-top-color: var(--text);
		animation: spin 0.8s linear infinite;
	}
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
	.toast {
		position: fixed;
		left: 50%;
		bottom: calc(130px + var(--safe-bottom));
		transform: translateX(-50%);
		max-width: calc(100% - 32px);
		padding: 12px 18px;
		border-radius: 12px;
		background: var(--text);
		color: var(--bg);
		font-size: 15px;
		font-weight: 500;
		z-index: 100;
	}
	.toast.error {
		background: var(--red);
		color: #fff;
	}
</style>
