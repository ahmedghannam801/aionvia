// Server-side portfolio & certificate file storage (Supabase Storage bucket: 'portfolio-attachments').
//
// Object path convention: {user_id}/{file_id}.{ext}
//
// THE BUCKET IS PUBLIC-READ BY DESIGN. Uploaded screenshots and certificate
// documents produce immediate public URLs for frontend preview, and the owner
// chose to keep it that way (2026-12-10). Anyone holding one of those URLs can
// open the file with no account and no expiry, and the public FAQ says so in
// both languages (`server/seo/answers.ts`).
//
// Because the bucket is public, an object is only as private as its URL. That
// makes cleanup the other half of the deal: every path that removes a row
// pointing at an object removes the object too (`deletePortfolioFileForUrl`),
// and account deletion empties the user's folder before the identity row is
// deleted (`server/db/account.ts`).
//
// Mutations stay strictly owned by {user_id}.

import { randomUUID } from 'crypto';
import { getSupabaseServer } from './supabase.ts';
import { pathBelongsToUser } from './cvStorage.ts';
import { deleteStoredFilesUnderPrefix, type StorageBucket, type StorageSweepResult } from './storageCleanup.ts';

export const PORTFOLIO_BUCKET = 'portfolio-attachments';
export const MAX_PORTFOLIO_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

/** Where Supabase Storage serves the objects of a public bucket from. */
const PUBLIC_OBJECT_MARKER = `/storage/v1/object/public/${PORTFOLIO_BUCKET}/`;

const EXT_BY_MIME: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
  'application/pdf': 'pdf',
};

export interface UploadedPortfolioFile {
  path: string;
  size: number;
  fileName: string;
  publicUrl: string;
}

export function extensionForPortfolioMimeType(mimeType: string): string | null {
  return EXT_BY_MIME[mimeType.toLowerCase()] ?? null;
}

/**
 * Uploads a portfolio screenshot, thumbnail, or certification file into the caller's folder.
 */
export async function uploadPortfolioFile(
  userId: string,
  fileName: string,
  buffer: Buffer,
  mimeType: string
): Promise<UploadedPortfolioFile> {
  const ext = extensionForPortfolioMimeType(mimeType);
  if (!ext) {
    throw new Error('Unsupported file type. Allowed: PNG, JPEG, WebP, GIF, SVG, PDF.');
  }
  if (buffer.length === 0) {
    throw new Error('Empty file');
  }
  if (buffer.length > MAX_PORTFOLIO_FILE_BYTES) {
    throw new Error('File exceeds the 10 MB maximum limit');
  }

  const fileId = randomUUID();
  const path = `${userId}/${fileId}.${ext}`;

  const { error } = await getSupabaseServer()
    .storage.from(PORTFOLIO_BUCKET)
    .upload(path, buffer, { contentType: mimeType, upsert: false });
  if (error) throw error;

  const { data } = getSupabaseServer()
    .storage.from(PORTFOLIO_BUCKET)
    .getPublicUrl(path);

  return {
    path,
    size: buffer.length,
    fileName,
    publicUrl: data.publicUrl,
  };
}

/**
 * The object path inside `portfolio-attachments` that a public URL points at,
 * or null when the URL is not one of this bucket's public URLs.
 *
 * The client stores the upload response's `publicUrl` as-is (project
 * thumbnail, project screenshot, certificate document), so parsing that string
 * is the only way back from a stored row to the object it can delete. A URL a
 * user pasted from somewhere else, a signed URL, and a different bucket all
 * return null and are therefore never touched.
 */
export function portfolioObjectPathFromUrl(url: string | null | undefined): string | null {
  if (typeof url !== 'string' || url.trim() === '') return null;

  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;

  const markerIndex = parsed.pathname.indexOf(PUBLIC_OBJECT_MARKER);
  if (markerIndex === -1) return null;

  const encoded = parsed.pathname.slice(markerIndex + PUBLIC_OBJECT_MARKER.length);
  if (!encoded) return null;

  let decoded: string;
  try {
    decoded = decodeURIComponent(encoded);
  } catch {
    return null;
  }
  return decoded === '' ? null : decoded;
}

function portfolioBucket(): StorageBucket {
  return getSupabaseServer().storage.from(PORTFOLIO_BUCKET) as unknown as StorageBucket;
}

/** Empties one user's folder in the portfolio bucket. */
export async function deletePortfolioFilesForUser(userId: string): Promise<StorageSweepResult> {
  return deleteStoredFilesUnderPrefix(portfolioBucket(), userId);
}

/**
 * True when a stored row still points at this URL.
 *
 * The same object can be referenced from more than one place — a thumbnail
 * reused on a second project, a screenshot listed twice — so the object is
 * removed only once nothing points at it any more. Rows are read for this user
 * only: the URL is theirs, and another user's rows cannot legitimately point
 * at it.
 */
export async function portfolioUrlIsStillReferenced(userId: string, url: string): Promise<boolean> {
  const db = getSupabaseServer();

  const [projects, certifications] = await Promise.all([
    db.from('projects').select('thumbnail_url, screenshots').eq('profile_id', userId),
    db.from('profile_certifications').select('attachment_url').eq('profile_id', userId),
  ]);
  if (projects.error) throw projects.error;
  if (certifications.error) throw certifications.error;

  for (const row of projects.data ?? []) {
    if (typeof row.thumbnail_url === 'string' && row.thumbnail_url === url) return true;
    const screenshots = Array.isArray(row.screenshots) ? row.screenshots : [];
    if (screenshots.some((entry: unknown) => entry === url)) return true;
  }
  for (const row of certifications.data ?? []) {
    if (typeof row.attachment_url === 'string' && row.attachment_url === url) return true;
  }
  return false;
}

/**
 * Deletes the object a stored URL points at, when it is this user's object and
 * nothing else still points at it. Returns true only when an object was
 * removed.
 */
export async function deletePortfolioFileForUrl(
  userId: string,
  url: string | null | undefined
): Promise<boolean> {
  const path = portfolioObjectPathFromUrl(url);
  if (!path || !url) return false;
  // Never delete out of another user's folder, whatever the stored row says.
  if (!pathBelongsToUser(userId, path)) return false;
  if (await portfolioUrlIsStillReferenced(userId, url)) return false;

  const { error } = await getSupabaseServer().storage.from(PORTFOLIO_BUCKET).remove([path]);
  if (error) throw error;
  return true;
}

/**
 * Removes the files behind a set of stored URLs.
 *
 * Used after the rows are deleted: a file that cannot be removed is logged and
 * counted, never thrown, because the row is already gone and failing the
 * request would tell the user nothing useful.
 */
export async function deletePortfolioFilesForUrls(
  userId: string,
  urls: (string | null | undefined)[]
): Promise<{ removed: number; failed: string[] }> {
  const unique = [...new Set(urls.filter((url): url is string => typeof url === 'string' && url !== ''))];
  let removed = 0;
  const failed: string[] = [];

  for (const url of unique) {
    try {
      if (await deletePortfolioFileForUrl(userId, url)) removed += 1;
    } catch (error) {
      failed.push(url);
      console.error('[portfolio-storage] could not delete the object behind a stored URL', {
        userId,
        url,
        error,
      });
    }
  }

  return { removed, failed };
}
