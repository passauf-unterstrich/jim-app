// Entry point of the Jim chat connector (Supabase Edge Function). See handler.ts.
import { createClient } from '@supabase/supabase-js';
import { handle } from './handler.ts';

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const key = (Deno.env.get('SUPABASE_ANON_KEY') ?? Deno.env.get('SUPABASE_PUBLISHABLE_KEY'))!;
const options = { auth: { persistSession: false, autoRefreshToken: false } };
const authClient = createClient(supabaseUrl, key, options);

Deno.serve((req) =>
	handle(req, {
		supabaseUrl,
		publicUrl: Deno.env.get('JIM_MCP_URL') ?? `${supabaseUrl}/functions/v1/jim-mcp`,
		verify: async (token) => {
			// Verifies signature and expiry (JWKS, or the Auth server for symmetric keys).
			const { data, error } = await authClient.auth.getClaims(token);
			return !error && data?.claims.role === 'authenticated' ? (data.claims.sub ?? null) : null;
		},
		database: (token) =>
			createClient(supabaseUrl, key, {
				...options,
				db: { schema: 'jim' },
				global: { headers: { Authorization: `Bearer ${token}` } }
			})
	})
);
