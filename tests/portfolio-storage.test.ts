// The portfolio bucket is public by design (see server/db/portfolioStorage.ts),
// so the part that has to be right is the cleanup: the objects behind a stored
// public URL are the only handle anyone has on a file, and a delete that only
// removes the row leaves the file readable by whoever kept the link.
//
// These are the database-free checks: reading the object path back out of a
// stored URL, and emptying a user's folder page by page without losing the
// paths that could not be removed.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { portfolioObjectPathFromUrl } from '../server/db/portfolioStorage.ts';
import { deleteStoredFilesUnderPrefix, describeError, type StorageBucket } from '../server/db/storageCleanup.ts';

const PUBLIC_BASE = 'https://project.supabase.co/storage/v1/object/public/portfolio-attachments/';

/** A bucket that behaves like Supabase Storage: paged listing, chunked removal. */
class FakeBucket implements StorageBucket {
  listCalls: { path: string; limit?: number; offset?: number }[] = [];
  removeCalls: string[][] = [];

  constructor(
    private readonly names: string[],
    private readonly options: {
      failList?: boolean;
      failRemoveWhen?: (paths: string[]) => boolean;
    } = {}
  ) {}

  async list(path: string, options?: { limit?: number; offset?: number }) {
    this.listCalls.push({ path, limit: options?.limit, offset: options?.offset });
    if (this.options.failList) return { data: null, error: new Error('listing refused') };
    const limit = options?.limit ?? 100;
    const offset = options?.offset ?? 0;
    return {
      data: this.names.slice(offset, offset + limit).map((name) => ({ name })),
      error: null,
    };
  }

  async remove(paths: string[]) {
    this.removeCalls.push(paths);
    if (this.options.failRemoveWhen?.(paths)) return { data: null, error: { message: 'denied' } };
    return { data: paths.map((name) => ({ name })), error: null };
  }
}

describe('the object path behind a stored public URL', () => {
  it('reads the path out of a public bucket URL', () => {
    assert.equal(
      portfolioObjectPathFromUrl(`${PUBLIC_BASE}user-1/8c1f.png`),
      'user-1/8c1f.png'
    );
  });

  it('decodes an escaped file name', () => {
    assert.equal(
      portfolioObjectPathFromUrl(`${PUBLIC_BASE}user-1/certificate%20scan.pdf`),
      'user-1/certificate scan.pdf'
    );
  });

  it('ignores a URL that belongs to another site or another bucket', () => {
    assert.equal(portfolioObjectPathFromUrl('https://example.com/portfolio/me.png'), null);
    assert.equal(
      portfolioObjectPathFromUrl(
        'https://project.supabase.co/storage/v1/object/public/cv-files/user-1/cv.pdf'
      ),
      null
    );
  });

  it('ignores a signed URL, which is not a public object URL', () => {
    assert.equal(
      portfolioObjectPathFromUrl(
        'https://project.supabase.co/storage/v1/object/sign/portfolio-attachments/user-1/a.png?token=abc'
      ),
      null
    );
  });

  it('ignores anything that is not an http(s) URL', () => {
    assert.equal(portfolioObjectPathFromUrl('javascript:alert(1)'), null);
    assert.equal(portfolioObjectPathFromUrl('data:image/png;base64,AAAA'), null);
  });

  it('ignores empty and malformed values', () => {
    assert.equal(portfolioObjectPathFromUrl(''), null);
    assert.equal(portfolioObjectPathFromUrl('   '), null);
    assert.equal(portfolioObjectPathFromUrl('not a url'), null);
    assert.equal(portfolioObjectPathFromUrl(null), null);
    assert.equal(portfolioObjectPathFromUrl(undefined), null);
    assert.equal(portfolioObjectPathFromUrl(PUBLIC_BASE), null);
  });
});

describe('emptying a user folder', () => {
  it('walks every page of a folder larger than one page', async () => {
    const names = Array.from({ length: 250 }, (_, index) => `file-${index}.png`);
    const bucket = new FakeBucket(names);

    const result = await deleteStoredFilesUnderPrefix(bucket, 'user-1');

    assert.equal(result.removed, 250);
    assert.deepEqual(result.remaining, []);
    assert.deepEqual(
      bucket.listCalls.map((call) => call.offset),
      [0, 100, 200],
      'a single list call would have stopped at 100 and left the rest behind'
    );
    assert.ok(
      bucket.removeCalls.flat().every((path) => path.startsWith('user-1/')),
      'every removal must stay inside the folder'
    );
  });

  it('removes nothing and lists once when the folder is empty', async () => {
    const bucket = new FakeBucket([]);

    const result = await deleteStoredFilesUnderPrefix(bucket, 'user-1');

    assert.equal(result.removed, 0);
    assert.deepEqual(result.remaining, []);
    assert.equal(bucket.removeCalls.length, 0);
    assert.equal(bucket.listCalls.length, 1);
  });

  it('reports the paths a failed removal left behind instead of dropping them', async () => {
    // 150 objects: the first removal chunk of 100 succeeds, the chunk of 50
    // that follows is refused, and the test is that those 50 are reported.
    const names = Array.from({ length: 150 }, (_, index) => `file-${index}.png`);
    const bucket = new FakeBucket(names, {
      failRemoveWhen: (paths) => paths.includes('user-1/file-120.png'),
    });

    const result = await deleteStoredFilesUnderPrefix(bucket, 'user-1');

    assert.equal(result.removed, 100);
    assert.equal(result.remaining.length, 50);
    assert.equal(result.remaining[0], 'user-1/file-100.png');
    assert.equal(result.remaining.at(-1), 'user-1/file-149.png');
  });

  it('throws when the folder cannot be listed at all', async () => {
    const bucket = new FakeBucket(['a.png'], { failList: true });

    await assert.rejects(() => deleteStoredFilesUnderPrefix(bucket, 'user-1'), /listing refused/);
  });
});

describe('describeError', () => {
  it('reads a message out of whatever was thrown', () => {
    assert.equal(describeError(new Error('boom')), 'boom');
    assert.equal(describeError('boom'), 'boom');
    assert.equal(describeError({ message: 'boom' }), 'boom');
    assert.equal(describeError(null), 'unknown error');
  });
});
