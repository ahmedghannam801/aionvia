// Shared Storage cleanup for Supabase Storage folders.
//
// WHY THIS EXISTS
//
// Supabase Storage has no cascade: deleting the row that named an object — or
// the whole auth user — leaves the object in the bucket. Every bucket this
// project uses stores one folder per user, `{user_id}/...`, so cleanup is
// always "empty that folder", and it is needed in two places that must not
// drift apart: account deletion and single-row deletion.
//
// `list` is capped at 100 entries per call by Supabase. A single
// `list(prefix, { limit: 1000 })` therefore stops at 100 and silently leaves
// the rest behind, which is exactly the kind of leftover this module exists to
// prevent, so the pages are walked until one comes back short.

/** The slice of a Supabase Storage bucket API the cleanup needs. */
export interface StorageBucket {
  list(
    path: string,
    options?: { limit?: number; offset?: number }
  ): Promise<{ data: { name: string }[] | null; error: unknown }>;
  remove(paths: string[]): Promise<{ data: unknown; error: unknown }>;
}

export interface StorageSweepResult {
  /** How many objects are gone. */
  removed: number;
  /** Full object paths that could not be removed. Never silently dropped. */
  remaining: string[];
}

const LIST_PAGE_SIZE = 100;
const MAX_LIST_PAGES = 100; // 10,000 objects; a folder that large is a bug, not a user
const REMOVE_CHUNK_SIZE = 100;

/**
 * Deletes every object directly under `prefix` in one bucket.
 *
 * A listing failure is thrown, because without the listing nothing can be
 * removed and the caller has to record that. A removal failure is not thrown:
 * the paths that survived are returned in `remaining` so the caller can report
 * them with the user they belonged to.
 */
export async function deleteStoredFilesUnderPrefix(
  bucket: StorageBucket,
  prefix: string,
  pageSize: number = LIST_PAGE_SIZE
): Promise<StorageSweepResult> {
  if (!prefix) throw new Error('A storage prefix is required');

  const names: string[] = [];
  for (let page = 0; page < MAX_LIST_PAGES; page += 1) {
    const { data, error } = await bucket.list(prefix, {
      limit: pageSize,
      offset: page * pageSize,
    });
    if (error) throw error;
    const batch = (data ?? [])
      .filter((entry) => entry && typeof entry.name === 'string' && entry.name !== '')
      .map((entry) => entry.name);
    names.push(...batch);
    if (batch.length < pageSize) break;
  }

  const remaining: string[] = [];
  let removed = 0;
  for (let index = 0; index < names.length; index += REMOVE_CHUNK_SIZE) {
    const chunk = names.slice(index, index + REMOVE_CHUNK_SIZE).map((name) => `${prefix}/${name}`);
    const { error } = await bucket.remove(chunk);
    if (error) {
      remaining.push(...chunk);
      continue;
    }
    removed += chunk.length;
  }

  return { removed, remaining };
}

/** A readable message for anything thrown, without leaking a stack to a log line. */
export function describeError(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  if (error && typeof error === 'object' && 'message' in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string') return message;
  }
  return 'unknown error';
}
