// Tests for the chat connector over real MCP JSON-RPC, with a fake database.
// Run: npm run test:mcp
import type { SupabaseClient } from '@supabase/supabase-js';
import { handle, type Deps } from './handler.ts';

type Call = { table: string; op: string; payload?: unknown; filters: unknown[][] };

/** Minimal stand-in for the supabase-js query builder that records calls. */
function fakeDb(data: Record<string, unknown[]>, calls: Call[]) {
	return {
		from(table: string) {
			const call: Call = { table, op: 'select', filters: [] };
			let single = false;
			const builder: Record<string, unknown> = {
				then(resolve: (v: unknown) => void) {
					calls.push(call);
					const rows = data[table] ?? [];
					const value = call.op === 'insert' ? [{ id: 'new-id' }] : rows;
					resolve({ data: single ? (value[0] ?? null) : value, error: null });
				}
			};
			for (const op of ['insert', 'update', 'upsert', 'delete'])
				builder[op] = (payload?: unknown) => ((call.op = op), (call.payload = payload), builder);
			for (const f of ['select', 'order', 'eq', 'gte', 'in', 'limit', 'lte'])
				builder[f] = (...args: unknown[]) => (f !== 'select' && call.filters.push([f, ...args]), builder);
			builder.single = builder.maybeSingle = () => ((single = true), builder);
			return builder;
		}
	} as unknown as SupabaseClient;
}

function setup(data: Record<string, unknown[]> = {}) {
	const calls: Call[] = [];
	const deps: Deps = {
		supabaseUrl: 'https://ref.supabase.co',
		publicUrl: 'https://ref.supabase.co/functions/v1/jim-mcp',
		verify: (token) => Promise.resolve(token === 'good' ? 'user-1' : null),
		database: () => fakeDb(data, calls)
	};
	return { calls, deps };
}

let nextId = 1;
async function rpc(deps: Deps, method: string, params: unknown = {}, token = 'good') {
	const res = await handle(
		new Request('https://ref.supabase.co/functions/v1/jim-mcp', {
			method: 'POST',
			headers: {
				authorization: `Bearer ${token}`,
				'content-type': 'application/json',
				accept: 'application/json, text/event-stream',
				'mcp-protocol-version': '2025-06-18'
			},
			body: JSON.stringify({ jsonrpc: '2.0', id: nextId++, method, params })
		}),
		deps
	);
	return {
		status: res.status,
		headers: res.headers,
		body: res.status === 200 ? await res.json() : await res.text()
	};
}

const assert = (ok: unknown, msg: string) => {
	if (!ok) throw new Error(msg);
};

Deno.test('publishes protected resource metadata pointing at Supabase Auth', async () => {
	const { deps } = setup();
	const res = await handle(
		new Request('https://x/functions/v1/jim-mcp/.well-known/oauth-protected-resource'),
		deps
	);
	const body = await res.json();
	assert(body.authorization_servers[0] === 'https://ref.supabase.co/auth/v1', 'auth server');
	assert(body.resource === deps.publicUrl, 'resource');
});

Deno.test('rejects missing or invalid tokens with an OAuth challenge', async () => {
	const { deps, calls } = setup();
	const res = await rpc(deps, 'tools/list', {}, 'bad');
	assert(res.status === 401, `status ${res.status}`);
	assert(res.headers.get('www-authenticate')?.includes('resource_metadata='), 'challenge header');
	assert(calls.length === 0, 'no database access');
});

Deno.test('initialize returns coach instructions', async () => {
	const { deps } = setup();
	const res = await rpc(deps, 'initialize', {
		protocolVersion: '2025-06-18',
		capabilities: {},
		clientInfo: { name: 'test', version: '1' }
	});
	assert(res.body.result.instructions.includes('get_training'), 'instructions');
});

Deno.test('lists all tools', async () => {
	const { deps } = setup();
	const res = await rpc(deps, 'tools/list');
	const names = res.body.result.tools.map((t: { name: string }) => t.name).sort();
	const expected = [
		'get_exercise',
		'get_training',
		'log_checkin',
		'log_measurement',
		'log_session',
		'set_away',
		'update_plan',
		'update_profile',
		'upsert_exercise'
	];
	assert(JSON.stringify(names) === JSON.stringify(expected), `tools: ${names}`);
});

Deno.test('get_training falls back to the starting plan', async () => {
	const { deps } = setup();
	const res = await rpc(deps, 'tools/call', { name: 'get_training', arguments: {} });
	const out = JSON.parse(res.body.result.content[0].text);
	assert(out.plan.workouts[0].id === 'A', 'start plan');
	assert(
		out.progress.next_workout === 'A' && out.progress.phase.name === 'Ankommen',
		JSON.stringify(out.progress)
	);
	assert(
		out.exercises.some((e: { id: string }) => e.id === 'knee-pushup'),
		'library listed'
	);
});

Deno.test('update_plan rejects unknown exercises and saves valid plans', async () => {
	const { deps, calls } = setup();
	const start = JSON.parse(
		(await rpc(deps, 'tools/call', { name: 'get_training', arguments: {} })).body.result.content[0].text
	).plan;
	const bad = structuredClone(start);
	bad.workouts[0].blocks[1].items[0].exercise = 'moon-press';
	const r1 = await rpc(deps, 'tools/call', { name: 'update_plan', arguments: { plan: bad, reason: 'Test' } });
	assert(r1.body.result.isError && r1.body.result.content[0].text.includes('moon-press'), 'unknown rejected');
	assert(!calls.some((c) => c.op === 'insert'), 'nothing saved');

	start.workouts[0].blocks[3].rounds = 3;
	const r2 = await rpc(deps, 'tools/call', {
		name: 'update_plan',
		arguments: { plan: start, reason: 'Drei Runden' }
	});
	assert(!r2.body.result.isError, JSON.stringify(r2.body));
	const insert = calls.find((c) => c.table === 'plan_versions' && c.op === 'insert');
	assert((insert?.payload as { author: string }).author === 'chat', 'authored by chat');
});

Deno.test('log_session stores a dictated workout with sets and rounds', async () => {
	const { deps, calls } = setup();
	const res = await rpc(deps, 'tools/call', {
		name: 'log_session',
		arguments: {
			workout_id: 'A',
			effort: 8,
			pain_after: { elbow: 3 },
			sets: [{ exercise: 'db-bench', reps: 10, weight: 12 }],
			backyard: [
				{ round: 0, finished_s: 160 },
				{ round: 1, finished_s: null }
			]
		}
	});
	assert(!res.body.result.isError, JSON.stringify(res.body));
	const session = calls.find((c) => c.table === 'sessions' && c.op === 'insert')?.payload as {
		source: string;
		title: string;
	};
	assert(session.source === 'chat' && session.title === 'Drücken und Beine', JSON.stringify(session));
	const rounds = calls.find((c) => c.table === 'round_logs')?.payload as { round_s: number }[];
	assert(rounds.length === 2 && rounds[0].round_s === 300, 'rounds with default clock');
});
