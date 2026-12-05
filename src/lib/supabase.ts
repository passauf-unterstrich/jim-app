import { createClient } from '@supabase/supabase-js';
import { PUBLIC_SUPABASE_KEY, PUBLIC_SUPABASE_URL } from '$app/env/public';

/**
 * Browser client. Uses only the public key; RLS protects every row.
 * Jim's tables live in their own schema "jim", so it can share a Supabase
 * project with another app (Jeff) without touching its data.
 */
export const supabase = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_KEY, {
	db: { schema: 'jim' },
	auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' }
});

export const connectorUrl = `${PUBLIC_SUPABASE_URL}/functions/v1/jim-mcp`;

/** False until a Supabase project is set up; the app then only offers local mode. */
export const configured = !PUBLIC_SUPABASE_URL.includes('not-configured');
