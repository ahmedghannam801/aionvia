/**
 * How a finished file leaves the page.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * A candidate on a phone reported that "Download as PDF" opened a blank tab
 * and "Download Word" did nothing. Both files were built correctly and handed
 * to an `<a download>` pointing at a blob URL. In an app launched from the
 * home screen — which is what `display: standalone` in the manifest means on
 * iOS — the `download` attribute is not honoured: the click navigates to the
 * blob instead of saving it. A PDF then shows as a page that looks empty, and
 * a Word file, which the browser cannot display, shows nothing at all.
 *
 * These tests pin the decision that fixes it:
 *
 *   * an installed app that can share a file uses the share sheet, which is
 *     the only route iOS honours;
 *   * every other platform keeps the download it always had, so nothing that
 *     works today changes;
 *   * a refused share falls back to the download rather than failing;
 *   * a dismissed share sheet is the candidate's decision, not an error to
 *     paper over with a second copy of the file.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { handOffFile, shouldShareFile } from '../src/lib/fileHandoff.ts';

const standaloneSharing = { standalone: true, canShareFile: true };
const standaloneNoShare = { standalone: true, canShareFile: false };
const browserTab = { standalone: false, canShareFile: true };
const plainBrowser = { standalone: false, canShareFile: false };

describe('choosing how a file leaves the page', () => {
  it('uses the share sheet only in an installed app that can share', () => {
    assert.equal(shouldShareFile(standaloneSharing), true);
    assert.equal(shouldShareFile(standaloneNoShare), false);
    assert.equal(shouldShareFile(browserTab), false);
    assert.equal(shouldShareFile(plainBrowser), false);
  });

  it('never changes the route a normal browser tab already uses', async () => {
    const calls: string[] = [];
    const route = await handOffFile(blob(), 'CV.pdf', browserTab, {
      share: async () => {
        calls.push('share');
      },
      download: () => {
        calls.push('download');
      },
    });

    assert.equal(route, 'downloaded');
    assert.deepEqual(calls, ['download']);
  });

  it('shares the file in an installed app', async () => {
    const calls: string[] = [];
    const route = await handOffFile(blob(), 'CV.pdf', standaloneSharing, {
      share: async (file) => {
        calls.push(`share:${file.name}:${file.type}`);
      },
      download: () => {
        calls.push('download');
      },
    });

    assert.equal(route, 'shared');
    assert.deepEqual(calls, ['share:CV.pdf:application/pdf']);
  });

  it('falls back to the download when the platform refuses to share', async () => {
    const calls: string[] = [];
    const route = await handOffFile(blob(), 'CV.docx', standaloneSharing, {
      share: async () => {
        throw new Error('NotAllowedError');
      },
      download: () => {
        calls.push('download');
      },
    });

    assert.equal(route, 'downloaded');
    assert.deepEqual(calls, ['download']);
  });

  it('treats a dismissed share sheet as the candidate deciding not to save', async () => {
    const calls: string[] = [];
    await assert.rejects(
      handOffFile(blob(), 'CV.pdf', standaloneSharing, {
        share: async () => {
          const abort = new Error('The user aborted a request.');
          abort.name = 'AbortError';
          throw abort;
        },
        download: () => {
          calls.push('download');
        },
      })
    );
    assert.deepEqual(calls, [], 'a dismissed sheet must not save a second copy');
  });
});

function blob(): Blob {
  return new Blob([new Uint8Array([1, 2, 3])], { type: 'application/pdf' });
}
