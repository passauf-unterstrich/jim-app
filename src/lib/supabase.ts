import { createClient } from '@supabase/supabase-js';
import { PUBLIC_SUPABASE_KEY, PUBLIC_SUPABASE_URL } from '$app/env/public';

/** Browser client. Uses only the public key; RLS protects every row. */
export const supabase = createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_KEY, {
	auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' }
});

export const connectorUrl = `${PUBLIC_SUPABASE_URL}/functions/v1/mcp`;

/** False until a Supabase project is set up; the app then only offers local mode. */
export const configured = !PUBLIC_SUPABASE_URL.includes('not-configured');
