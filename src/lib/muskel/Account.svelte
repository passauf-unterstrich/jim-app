<script lang="ts">
	// Sign in to keep the history across devices. Accounts are created by the owner.
	import { muskel } from './store.svelte.ts';

	let email = $state('');
	let password = $state('');
	let busy = $state(false);

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		busy = true;
		await muskel.signIn(email, password);
		busy = false;
	}
</script>

{#if muskel.session}
	<div class="spread small">
		<span class="muted">{muskel.session.user.email}</span>
		<button class="link" onclick={() => muskel.signOut()}>Abmelden</button>
	</div>
{:else}
	<form class="stack" onsubmit={submit}>
		<p class="small muted">Anmelden, damit deine Workouts gespeichert bleiben.</p>
		<input class="input" type="email" autocomplete="email" placeholder="E-Mail" required bind:value={email} />
		<input
			class="input"
			type="password"
			autocomplete="current-password"
			placeholder="Passwort"
			required
			bind:value={password}
		/>
		<button class="btn primary block" disabled={busy}>{busy ? 'Einen Moment…' : 'Anmelden'}</button>
		{#if muskel.error}<p class="small" style="color: var(--red)">{muskel.error}</p>{/if}
	</form>
{/if}

<style>
	.link {
		color: var(--muted);
		text-decoration: underline;
		text-underline-offset: 4px;
	}
</style>
