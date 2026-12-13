<script lang="ts">
	// Account in the corner: a small round button that shows whether everything
	// is synced. Tap it to sign in, create an account, or sign out.
	import Icon from '#lib/components/Icon.svelte';
	import Sheet from '#lib/components/Sheet.svelte';
	import { muskel } from './store.svelte.ts';

	let open = $state(false);
	let mode = $state<'in' | 'up'>('up');
	let email = $state('');
	let password = $state('');
	let busy = $state(false);
	let confirmSent = $state(false);

	const initial = $derived(muskel.session?.user.email?.charAt(0).toUpperCase() ?? '');
	const synced = $derived(!muskel.unsynced.length);

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		busy = true;
		if (mode === 'in') {
			await muskel.signIn(email, password);
			if (muskel.session) open = false;
		} else {
			const needsConfirm = await muskel.signUp(email, password);
			if (needsConfirm && !muskel.error) confirmSent = true;
			else if (muskel.session) open = false;
		}
		busy = false;
	}
</script>

<button
	class="avatar"
	class:in={!!muskel.session}
	onclick={() => (open = true)}
	aria-label={muskel.session ? `Konto ${muskel.session.user.email}` : 'Anmelden'}
>
	{#if muskel.session}{initial}{:else}<Icon name="person" size={18} />{/if}
	{#if muskel.session}<span class="sync" class:pending={!synced} aria-hidden="true"></span>{/if}
</button>

<Sheet bind:open title={muskel.session ? 'Konto' : mode === 'in' ? 'Anmelden' : 'Konto erstellen'}>
	{#if muskel.session}
		<div class="stack">
			<p>{muskel.session.user.email}</p>
			<p class="small muted">
				{synced
					? 'Alle Workouts sind gespeichert.'
					: `${muskel.unsynced.length} Workout wartet auf Verbindung.`}
			</p>
			<button class="btn block" onclick={() => (muskel.signOut(), (open = false))}>Abmelden</button>
		</div>
	{:else if confirmSent}
		<div class="stack">
			<p>Fast fertig. Wir haben dir eine E-Mail an <b>{email}</b> geschickt.</p>
			<p class="small muted">Tippe auf den Link darin, dann bist du angemeldet.</p>
			<button class="btn block" onclick={() => ((confirmSent = false), (mode = 'in'))}>Zur Anmeldung</button>
		</div>
	{:else}
		<form class="stack" onsubmit={submit}>
			<div class="segmented" role="group" aria-label="Konto">
				<button type="button" aria-pressed={mode === 'up'} onclick={() => (mode = 'up')}>Neu</button>
				<button type="button" aria-pressed={mode === 'in'} onclick={() => (mode = 'in')}>Anmelden</button>
			</div>
			<input
				id="muskel-email"
				class="input"
				type="email"
				autocomplete="email"
				placeholder="E-Mail"
				required
				bind:value={email}
			/>
			<input
				id="muskel-password"
				class="input"
				type="password"
				autocomplete={mode === 'in' ? 'current-password' : 'new-password'}
				minlength="8"
				placeholder="Passwort"
				required
				bind:value={password}
			/>
			<button class="btn primary block" disabled={busy}>
				{busy ? 'Einen Moment…' : mode === 'in' ? 'Anmelden' : 'Konto erstellen'}
			</button>
			{#if muskel.error}<p class="small err">{muskel.error}</p>{/if}
			<p class="tiny faint">Dein Verlauf wird mit dem Konto gespeichert, auf jedem Gerät.</p>
		</form>
	{/if}
</Sheet>

<style>
	.avatar {
		position: fixed;
		top: calc(14px + var(--safe-top));
		right: max(16px, env(safe-area-inset-right, 0px));
		width: 36px;
		height: 36px;
		border-radius: 50%;
		border: 0.5px solid var(--line);
		background: rgba(0, 0, 0, 0.6);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		display: grid;
		place-items: center;
		color: var(--muted);
		font-weight: 600;
		font-size: 15px;
		z-index: 12;
	}
	.avatar.in {
		background: var(--text);
		color: var(--bg);
		border-color: var(--text);
	}
	.sync {
		position: absolute;
		right: -1px;
		bottom: -1px;
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--text);
		border: 2px solid var(--bg);
	}
	.sync.pending {
		background: var(--yellow);
	}
	.err {
		color: var(--red);
	}
</style>
