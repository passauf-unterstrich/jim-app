<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { OAuthGrant } from '@supabase/supabase-js';
	import { COACH_PROMPT } from '#shared/coach.ts';
	import { training } from '#lib/training.svelte.ts';
	import { connectorUrl, supabase } from '#lib/supabase.ts';
	import { notify } from '#lib/toast.svelte.ts';

	let form = $state({
		body: training.profile.body,
		injuries: training.profile.injuries,
		goals: training.profile.goals,
		equipment: training.profile.equipment
	});
	const dirty = $derived(
		(Object.keys(form) as (keyof typeof form)[]).some((k) => form[k] !== training.profile[k])
	);

	function save() {
		training.put('profiles', { ...form });
		notify('Gespeichert');
	}

	async function copy(text: string, label: string) {
		await navigator.clipboard.writeText(text);
		notify(`${label} kopiert`);
	}

	let grants = $state<OAuthGrant[]>([]);
	async function loadGrants() {
		if (training.local) return;
		const { data } = await supabase.auth.oauth.listGrants();
		grants = data ?? [];
	}
	$effect(() => void loadGrants());

	async function revoke(grant: OAuthGrant) {
		const { error } = await supabase.auth.oauth.revokeGrant({ clientId: grant.client.id });
		if (error) notify(error.message, 'error');
		else {
			notify('Zugriff widerrufen');
			loadGrants();
		}
	}

	async function signOut() {
		await training.signOut();
		goto(resolve('/login'));
	}
</script>

<svelte:head><title>Profil · Jim</title></svelte:head>

<div class="page">
	<header class="page-head">
		<p class="eyebrow">{training.local ? 'Nur auf diesem Gerät' : training.session?.user.email}</p>
		<h1>Profil</h1>
		{#if training.pending}
			<p class="tiny muted">
				{training.pending} Einträge warten auf Empfang und werden automatisch nachgeschoben.
			</p>
		{/if}
	</header>

	<section class="stack">
		<div>
			<h3 class="section-title">Was Jim über dich weiß</h3>
			<p class="small muted">
				Der Chat liest das vor jeder Planung und ergänzt es, wenn du ihm etwas Neues erzählst.
			</p>
		</div>
		<label class="field">
			Körper<textarea
				class="input"
				bind:value={form.body}
				placeholder="Alter, Größe, Gewicht, Sportgeschichte"
				maxlength="2000"></textarea>
		</label>
		<label class="field">
			Beschwerden<textarea
				class="input"
				bind:value={form.injuries}
				placeholder="Welche Gelenke, seit wann, was tut weh"
				maxlength="4000"></textarea>
		</label>
		<label class="field">
			Ziele und Zeit<textarea
				class="input"
				bind:value={form.goals}
				placeholder="Was willst du erreichen, wie oft, wie lange"
				maxlength="2000"></textarea>
		</label>
		<label class="field">
			Studio und Ausstattung<textarea
				class="input"
				bind:value={form.equipment}
				placeholder="Studio, Geräte zuhause"
				maxlength="2000"></textarea>
		</label>
		<button class="btn block" disabled={!dirty} onclick={save}>Speichern</button>
	</section>

	{#if !training.local}
		<section class="stack">
			<div>
				<h3 class="section-title">Chat verbinden</h3>
				<p class="small muted">
					Dann kannst du im Claude-Chat sagen „Hab heute A gemacht, Ellbogen 3“ oder „Ich bin ab Montag
					Skifahren“, und Jim passt sich an.
				</p>
			</div>
			<ol class="steps small">
				<li>In Claude: Einstellungen → Connectors → Eigenen Connector hinzufügen.</li>
				<li>Name „Jim“, Adresse unten einfügen.</li>
				<li>Verbinden, auf der Jim-Seite „Erlauben“ tippen.</li>
				<li>Am besten ein Claude-Projekt „Jim“ anlegen und den Connector dort einschalten.</li>
			</ol>
			<button class="url num small" onclick={() => copy(connectorUrl, 'Adresse')}>{connectorUrl}</button>
			<button class="btn small" onclick={() => copy(COACH_PROMPT, 'Anleitung')}>
				Coach-Anleitung kopieren
			</button>

			{#if grants.length}
				<p class="tiny muted">Verbundene Chats gelten für Jim und Jeff gemeinsam.</p>
				<div class="list">
					{#each grants as g (g.client.id)}
						<div class="list-item">
							<span style="flex:1">{g.client.name ?? 'Chat'}</span>
							<button class="btn small" onclick={() => revoke(g)}>Widerrufen</button>
						</div>
					{/each}
				</div>
			{/if}
		</section>
	{:else}
		<p class="small muted">
			Ohne Konto bleibt alles auf diesem Gerät, und der Chat kann nichts sehen. Mit einem Konto (siehe
			Einrichtung) wird alles synchronisiert.
		</p>
	{/if}

	<button class="btn block" onclick={signOut}>
		{training.local ? 'Lokalen Modus verlassen' : 'Abmelden'}
	</button>
</div>

<style>
	.steps {
		margin: 0;
		padding-left: 20px;
		display: grid;
		gap: 4px;
	}
	.url {
		text-align: left;
		word-break: break-all;
		padding: 12px 0;
		border-top: 0.5px solid var(--line);
		border-bottom: 0.5px solid var(--line);
		color: var(--muted);
	}
</style>
