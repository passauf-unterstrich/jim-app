<script lang="ts">
	// Account in the corner: a small round button that shows whether everything
	// is synced. Tap it to sign in, create an account, or sign out.
	import Icon from '#lib/components/Icon.svelte';
	import Sheet from '#lib/components/Sheet.svelte';
	import { i18n, t } from '#lib/i18n.svelte.ts';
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
	aria-label={muskel.session
		? `${t('Konto', 'Account')} ${muskel.session.user.email}`
		: t('Anmelden', 'Sign in')}
>
	{#if muskel.session}{initial}{:else}<Icon name="person" size={18} />{/if}
	{#if muskel.session}<span class="sync" class:pending={!synced} aria-hidden="true"></span>{/if}
</button>

<Sheet
	bind:open
	title={muskel.session
		? t('Konto', 'Account')
		: mode === 'in'
			? t('Anmelden', 'Sign in')
			: t('Konto erstellen', 'Create account')}
>
	{#if muskel.session}
		<div class="stack">
			<p>{muskel.session.user.email}</p>
			<p class="small muted">
				{synced
					? t('Alle Workouts sind gespeichert.', 'All workouts are saved.')
					: `${muskel.unsynced.length} ${t('Workout wartet auf Verbindung.', 'workout waiting for a connection.')}`}
			</p>
			<button class="btn block" onclick={() => (muskel.signOut(), (open = false))}>
				{t('Abmelden', 'Sign out')}
			</button>
		</div>
	{:else if confirmSent}
		<div class="stack">
			<p>
				{t('Fast fertig. Wir haben dir eine E-Mail geschickt an', 'Almost done. We sent an e-mail to')}
				<b>{email}</b>.
			</p>
			<p class="small muted">
				{t('Tippe auf den Link darin, dann bist du angemeldet.', 'Tap the link in it and you are signed in.')}
			</p>
			<button class="btn block" onclick={() => ((confirmSent = false), (mode = 'in'))}>
				{t('Zur Anmeldung', 'Go to sign in')}
			</button>
		</div>
	{:else}
		<form class="stack" onsubmit={submit}>
			<div class="segmented" role="group" aria-label={t('Konto', 'Account')}>
				<button type="button" aria-pressed={mode === 'up'} onclick={() => (mode = 'up')}>
					{t('Neu', 'New')}
				</button>
				<button type="button" aria-pressed={mode === 'in'} onclick={() => (mode = 'in')}>
					{t('Anmelden', 'Sign in')}
				</button>
			</div>
			<input
				id="muskel-email"
				class="input"
				type="email"
				autocomplete="email"
				placeholder={t('E-Mail', 'E-mail')}
				required
				bind:value={email}
			/>
			<input
				id="muskel-password"
				class="input"
				type="password"
				autocomplete={mode === 'in' ? 'current-password' : 'new-password'}
				minlength="8"
				placeholder={t('Passwort', 'Password')}
				required
				bind:value={password}
			/>
			<button class="btn primary block" disabled={busy}>
				{busy
					? t('Einen Moment…', 'One moment…')
					: mode === 'in'
						? t('Anmelden', 'Sign in')
						: t('Konto erstellen', 'Create account')}
			</button>
			{#if muskel.error}<p class="small err">{muskel.error}</p>{/if}
			<p class="tiny faint">
				{t(
					'Dein Verlauf wird mit dem Konto gespeichert, auf jedem Gerät.',
					'Your history is saved with your account, on every device.'
				)}
			</p>
		</form>
	{/if}
	<div class="segmented lang" role="group" aria-label={t('Sprache', 'Language')}>
		<button aria-pressed={i18n.lang === 'de'} onclick={() => i18n.set('de')}>Deutsch</button>
		<button aria-pressed={i18n.lang === 'en'} onclick={() => i18n.set('en')}>English</button>
	</div>
</Sheet>

<style>
	.lang {
		margin-top: 28px;
	}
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
