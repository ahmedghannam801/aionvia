// Supabase Auth account operations — server-side only.
// The service-role client is used ONLY here, for privileged Auth admin calls.
// The target user is always the verified Supabase Auth user id; never a client-supplied id.
import { createClient } from '@supabase/supabase-js';
import { getSupabaseServer } from './supabase';
import { CV_BUCKET } from './cvStorage';
import { PORTFOLIO_BUCKET, deletePortfolioFilesForUser } from './portfolioStorage';
import { deleteStoredFilesUnderPrefix, describeError, type StorageBucket } from './storageCleanup';

/**
 * Verifies a password for a user without disturbing the service-role client.
 *
 * `signInWithPassword` stores the session it creates in the client's auth
 * state. Calling it on the shared service-role client would replace that
 * client's service-role session with a USER session, and every later call
 * through it would then run under the user's RLS context instead of the
 * service role — reads would return nothing and writes would be rejected.
 *
 * A throwaway client is therefore used for the sign-in, and the result is
 * discarded.
 */
async function verifyPassword(email: string, password: string): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error('Supabase server credentials are not configured');
  }
  const probe = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { error } = await probe.auth.signInWithPassword({ email, password });
  return !error;
}

/**
 * Change the authenticated user's password.
 * Requires the caller's current password (re-authentication) — Supabase Auth
 * verifies it server-side. The plaintext password is never stored or logged.
 */
export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<{ ok: boolean; error?: string }> {
  // Verify the current password for this user by attempting a sign-in.
  // getUserById is used instead of listUsers: a 1000-user page would silently
  // fail for every account beyond the first page.
  const { data: target, error: lookupError } = await getSupabaseServer().auth.admin.getUserById(userId);
  if (lookupError || !target?.user?.email) return { ok: false, error: 'Account not found' };
  const targetEmail = target.user.email;

  const correct = await verifyPassword(targetEmail, currentPassword);
  if (!correct) return { ok: false, error: 'Current password is incorrect' };

  const { error } = await getSupabaseServer().auth.admin.updateUserById(userId, {
    password: newPassword,
  });
  if (error) return { ok: false, error: 'Failed to update password' };
  return { ok: true };
}

/**
 * Change the authenticated user's email address.
 *
 * The current password is required, exactly as for a password change. The
 * login identity must not be changeable by anyone who merely holds a stolen
 * session token: without re-authentication an attacker could move the account
 * to an address they control and then reset the password.
 *
 * The Admin API applies the new address immediately; Supabase's confirmation
 * flow is not used here. The password check is therefore the authorization
 * boundary for this operation.
 */
export async function changeEmail(
  userId: string,
  newEmail: string,
  currentPassword: string
): Promise<{ ok: boolean; error?: string }> {
  const { data: target, error: lookupError } = await getSupabaseServer().auth.admin.getUserById(userId);
  if (lookupError || !target?.user?.email) return { ok: false, error: 'Account not found' };

  const correct = await verifyPassword(target.user.email, currentPassword);
  if (!correct) return { ok: false, error: 'Current password is incorrect' };

  const { error } = await getSupabaseServer().auth.admin.updateUserById(userId, {
    email: newEmail,
  });
  if (error) return { ok: false, error: 'Failed to update email' };
  return { ok: true };
}

/**
 * Delete the authenticated user's account.
 *
 * The caller's current password is required, exactly as for a password or an
 * email change. Deleting an account is irreversible and destroys every stored
 * file, so it must not be easier to trigger than changing an email: holding a
 * session token is not proof of who is holding it.
 *
 * `auth.users` cascades to the profile-owned tables via their FKs, but
 * Supabase Storage has NO cascade: an object outlives the row that named it.
 * Two buckets hold this user's files — `cv-files` (private) and
 * `portfolio-attachments` (public by design) — and both folders are emptied
 * BEFORE the identity row is deleted. The order matters twice over: the folder
 * name IS the user id, so once `deleteUser` has run there is nothing left that
 * maps a folder back to a person, and a public object that survives is still
 * readable by anyone holding its URL.
 *
 * A storage failure must not block the deletion itself, but it is never
 * silent: whatever could not be removed is logged with the user id and the
 * object paths, which is the only record a later manual cleanup can work from.
 */
export async function deleteAccount(
  userId: string,
  currentPassword: string
): Promise<{ ok: boolean; error?: string }> {
  // Re-authentication, exactly as a password or email change requires.
  //
  // Deletion destroys every stored file and cannot be undone, so a stolen
  // session token must not be enough to trigger it. The password is checked
  // against the login identity before anything is removed: a caller who
  // cannot prove they know it leaves with the account intact.
  const { data: target, error: lookupError } = await getSupabaseServer().auth.admin.getUserById(userId);
  if (lookupError || !target?.user?.email) return { ok: false, error: 'Account not found' };

  const correct = await verifyPassword(target.user.email, currentPassword);
  if (!correct) return { ok: false, error: 'Current password is incorrect' };

  // Captured before the identity row goes, so the log below can still say
  // whose files these were.
  const storageOwnerId = userId;
  const leftovers: { bucket: string; prefix: string; objects: string[] }[] = [];

  try {
    const portfolio = await deletePortfolioFilesForUser(storageOwnerId);
    if (portfolio.remaining.length > 0) {
      leftovers.push({
        bucket: PORTFOLIO_BUCKET,
        prefix: storageOwnerId,
        objects: portfolio.remaining,
      });
    }
  } catch (error) {
    leftovers.push({
      bucket: PORTFOLIO_BUCKET,
      prefix: storageOwnerId,
      objects: [`(folder could not be listed: ${describeError(error)})`],
    });
  }

  try {
    const cv = await deleteStoredFilesUnderPrefix(
      getSupabaseServer().storage.from(CV_BUCKET) as unknown as StorageBucket,
      storageOwnerId
    );
    if (cv.remaining.length > 0) {
      leftovers.push({ bucket: CV_BUCKET, prefix: storageOwnerId, objects: cv.remaining });
    }
  } catch (error) {
    leftovers.push({
      bucket: CV_BUCKET,
      prefix: storageOwnerId,
      objects: [`(folder could not be listed: ${describeError(error)})`],
    });
  }

  if (leftovers.length > 0) {
    console.error(
      '[account-delete] storage cleanup incomplete: the account is being deleted and these objects are now orphaned',
      JSON.stringify({ userId: storageOwnerId, leftovers })
    );
  }

  const { error } = await getSupabaseServer().auth.admin.deleteUser(userId);
  if (error) return { ok: false, error: 'Failed to delete account' };
  return { ok: true };
}
