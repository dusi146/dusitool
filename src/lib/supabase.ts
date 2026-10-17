import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = (): boolean => {
  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      supabaseUrl !== 'https://your-project-id.supabase.co' &&
      !supabaseUrl.includes('your-project-id')
  );
};

// Client for public operations
// A stalled read must not leave the UI in a loading state indefinitely.
// Writes and uploads retain their original timing and behavior.
const fetchWithReadTimeout: typeof fetch = async (input, init) => {
  const method = init?.method || (input instanceof Request ? input.method : 'GET');
  if (!['GET', 'HEAD'].includes(method.toUpperCase())) return fetch(input, init);
  const controller = new AbortController();
  const upstream = init?.signal || (input instanceof Request ? input.signal : undefined);
  const abort = () => controller.abort();
  if (upstream?.aborted) controller.abort();
  else upstream?.addEventListener('abort', abort, { once: true });
  const timer = setTimeout(abort, 8000);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
    upstream?.removeEventListener('abort', abort);
  }
};

export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey, { global: { fetch: fetchWithReadTimeout } })
  : null;
