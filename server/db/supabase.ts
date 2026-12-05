import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { metrics } from '../observability/telemetry.ts';

// Server-side Supabase client — service role for trusted server operations.
// NEVER expose this to the frontend; never commit credentials.
//
// The credentials are read lazily (on first use) so that dotenv has populated
// process.env before the client is constructed, regardless of import order.
let client: SupabaseClient | null = null;

/**
 * A fetch that measures how long the database took.
 *
 * Every call to the database goes through one client, and the client makes
 * its calls with this function. Wrapping it here means the database latency
 * is measured without touching a single call site — and without a query
 * being recorded that could carry a parameter value.
 *
 * Only the path is recorded, never the body and never the query string: the
 * table and the operation are what an operator needs, and the values are not
 * theirs to read.
 */
async function measuredFetch(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> {
  const startedAt = Date.now();
  const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
  const path = safePath(url);

  try {
    const response = await fetch(input, init);
    const durationMs = Date.now() - startedAt;
    const labels = { path };
    metrics.dbQueries.inc(labels);
    metrics.dbDuration.observe(durationMs, labels);
    return response;
  } catch (error) {
    const durationMs = Date.now() - startedAt;
    const labels = { path };
    metrics.dbQueries.inc(labels);
    metrics.dbDuration.observe(durationMs, labels);
    throw error;
  }
}

/** The path of a database URL, without the host and without the query. */
function safePath(url: string): string {
  try {
    return new URL(url).pathname || '/';
  } catch {
    return 'unknown';
  }
}

export function getSupabaseServer(): SupabaseClient {
  if (!client) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      throw new Error('Supabase server credentials are not configured');
    }
    client = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
      global: { fetch: measuredFetch },
    });
  }
  return client;
}
