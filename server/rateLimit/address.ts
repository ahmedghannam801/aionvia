// The caller's address.
//
// WHY THIS IS NOT `req.ip`
// ------------------------
// Express derives `req.ip` from the socket. On Cloudflare Pages the request
// is handed to the application by the runtime's own Node HTTP shim, so the
// socket is a local one and `req.ip` is the same value for every caller —
// it is not the caller's address at all.
//
// Cloudflare sets `CF-Connecting-IP` on every request it forwards and
// removes any value the client sent, so it is the address the request really
// came from. `X-Forwarded-For` is the fallback for a deployment that is not
// behind Cloudflare, and the socket address is the last resort.
//
// The address is used to count, never to identify: the counter table holds a
// digest of it, and nothing else.

import type { Request } from 'express';

/**
 * The address the request came from.
 *
 * Returns an empty string when no address can be established. A caller with
 * no address shares one bucket, which is the safe direction: it can only make
 * the limit stricter for that group, never looser.
 */
export function clientAddress(req: Request): string {
  const connecting = req.headers['cf-connecting-ip'];
  if (typeof connecting === 'string' && connecting.trim()) {
    return connecting.trim();
  }

  // The first entry is the original client; the rest are the proxies it
  // passed through.
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }

  if (Array.isArray(connecting) && connecting[0]) return String(connecting[0]).trim();

  return req.ip ?? '';
}

/**
 * The identity a limit is counted against.
 *
 * The verified user id always wins. It comes from the Supabase token, so it
 * cannot be spoofed, and it follows the person across addresses. The address
 * is only used when there is no verified user — which is the case for the
 * public surface.
 */
export function limitIdentity(req: Request, subject: 'user' | 'address' | 'project'): string {
  if (subject === 'project') return 'project';

  if (subject === 'user') {
    const authUser = (req as Request & { authUser?: { id?: string } }).authUser;
    if (authUser?.id) return authUser.id;
    // A rule counted against the user, reached without a session, falls back
    // to the address. The rule's own namespace keeps it apart from the
    // address bucket of another namespace.
    return `anon:${clientAddress(req) || 'unknown'}`;
  }

  return clientAddress(req) || 'unknown';
}
