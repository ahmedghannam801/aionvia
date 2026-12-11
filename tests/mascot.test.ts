/**
 * The mascot: the artwork, and where it is allowed to appear.
 *
 * The character is a set of drawings that the interface points at by name, so
 * two things can silently break it: a pose that is referenced but was never
 * published, and a pose that drifts into a screen it does not belong on. This
 * test holds both.
 *
 * It reads the files rather than importing the components, so it needs no
 * browser and no database, and it runs with the rest of the pure suite.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { MASCOT_POSES, MASCOT_WIDTHS, mascotSrc, mascotSrcSet } from '../src/components/ui/Mascot.tsx';

const ROOT = join(import.meta.dirname, '..');
const MASCOT_DIR = join(ROOT, 'public', 'mascot');

/** The bytes of a PNG that say it is a PNG, and where its header starts. */
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/**
 * A PNG carries transparency in one of two ways: colour type 6 keeps an alpha
 * channel per pixel, and colour type 3 (a palette) carries a `tRNS` chunk that
 * names the transparent entries. The artwork uses the palette form to keep the
 * files small, so both count.
 */
const PNG_COLOUR_TYPE_RGBA = 6;
const PNG_COLOUR_TYPE_PALETTE = 3;

/** No single pose should be a heavy download for a page that draws it. */
const MAX_BYTES = 24 * 1024;

/** The chunk that makes a palette PNG transparent. */
const TRANSPARENCY_CHUNK = Buffer.from('tRNS', 'ascii');

interface PngHeader {
  width: number;
  height: number;
  bitDepth: number;
  colourType: number;
}

function readPngHeader(path: string): PngHeader {
  const bytes = readFileSync(path);
  assert.ok(bytes.subarray(0, 8).equals(PNG_SIGNATURE), `${path} is not a PNG`);
  assert.equal(bytes.subarray(12, 16).toString('ascii'), 'IHDR', `${path} has no IHDR`);
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
    bitDepth: bytes.readUInt8(24),
    colourType: bytes.readUInt8(25),
  };
}

const poses = Object.keys(MASCOT_POSES) as (keyof typeof MASCOT_POSES)[];

describe('mascot artwork', () => {
  it('publishes every pose at every width', () => {
    for (const pose of poses) {
      for (const width of MASCOT_WIDTHS) {
        const path = join(MASCOT_DIR, `${MASCOT_POSES[pose].file}-${width}.png`);
        assert.ok(existsSync(path), `missing artwork for "${pose}": ${path}`);
      }
    }
  });

  it('ships each pose as a transparent PNG at the width its name promises', () => {
    for (const pose of poses) {
      for (const width of MASCOT_WIDTHS) {
        const path = join(MASCOT_DIR, `${MASCOT_POSES[pose].file}-${width}.png`);
        const header = readPngHeader(path);
        assert.equal(header.width, width, `${pose}-${width}.png is ${header.width}px wide`);
        assert.equal(header.height, width, `${pose}-${width}.png is not square`);
        const bytes = readFileSync(path);
        const carriesTransparency =
          header.colourType === PNG_COLOUR_TYPE_RGBA ||
          (header.colourType === PNG_COLOUR_TYPE_PALETTE && bytes.includes(TRANSPARENCY_CHUNK));
        assert.ok(
          carriesTransparency,
          `${pose}-${width}.png has no transparent pixels, so it cannot sit on a page`
        );
        assert.ok(header.bitDepth === 8, `${pose}-${width}.png is not 8-bit`);
      }
    }
  });

  it('keeps every pose small enough to draw on a page', () => {
    for (const pose of poses) {
      for (const width of MASCOT_WIDTHS) {
        const path = join(MASCOT_DIR, `${MASCOT_POSES[pose].file}-${width}.png`);
        const bytes = statSync(path).size;
        assert.ok(bytes <= MAX_BYTES, `${pose}-${width}.png is ${Math.round(bytes / 1024)} KB`);
      }
    }
  });

  it('gives every pose its own file and its own description', () => {
    const files = new Set<string>();
    const alts = new Set<string>();
    for (const pose of poses) {
      const art = MASCOT_POSES[pose];
      assert.ok(art.alt.trim().length > 0, `${pose} has no alt text`);
      assert.ok(
        !/^(image|picture|illustration|mascot)$/i.test(art.alt),
        `${pose}'s alt text does not describe the pose`
      );
      assert.ok(!files.has(art.file), `two poses share the file ${art.file}`);
      assert.ok(!alts.has(art.alt), `two poses share the alt text ${art.alt}`);
      files.add(art.file);
      alts.add(art.alt);
    }
  });

  it('addresses the artwork that exists', () => {
    for (const pose of poses) {
      for (const width of MASCOT_WIDTHS) {
        const address = mascotSrc(pose, width);
        const path = join(ROOT, 'public', address.replace(/^\//, ''));
        assert.ok(existsSync(path), `${address} does not exist`);
      }
      const srcSet = mascotSrcSet(pose);
      for (const width of MASCOT_WIDTHS) {
        assert.ok(srcSet.includes(`/mascot/${MASCOT_POSES[pose].file}-${width}.png ${width}w`));
      }
    }
  });
});

/** Reads a source file as text, for the placement rules below. */
function read(relativePath: string): string {
  return readFileSync(join(ROOT, relativePath), 'utf8');
}

/** How many times a file draws the character. */
function mascotAppearances(text: string): number {
  return (text.match(/<Mascot(?:Note)?[\s>]|mascot=\{\{?/g) ?? []).length;
}

describe('where the mascot appears', () => {
  it('welcomes a first-time candidate on the first step of onboarding', () => {
    const onboarding = read('src/components/views/OnboardingView.tsx');
    assert.match(onboarding, /<MascotNote\s+pose="cheer"/);
    assert.equal(
      mascotAppearances(onboarding),
      1,
      'the character belongs to one moment in the onboarding flow, not several'
    );
  });

  it('stands in the empty CV area and the empty applications area', () => {
    assert.match(read('src/components/views/DocumentsView.tsx'), /pose: 'reading'/);
    assert.match(read('src/components/views/ApplicationsView.tsx'), /pose: 'laptop'/);
  });

  it('appears once per screen at most', () => {
    for (const file of [
      'src/components/views/DocumentsView.tsx',
      'src/components/views/ApplicationsView.tsx',
      'src/components/views/OnboardingView.tsx',
    ]) {
      assert.equal(mascotAppearances(read(file)), 1, `${file} draws the character more than once`);
    }
  });

  it('is on the not-found page, with the line it says and a described pose', () => {
    const pages = read('server/seo/publicPages.ts');
    const notFound = pages.slice(pages.indexOf('export function renderNotFoundPage'));
    assert.match(notFound, /\/mascot\/facepalm-192\.png/);
    assert.match(notFound, /alt="Aionvia's cartoon character with a hand over his face"/);
    assert.match(notFound, /<p class="mascot-line">This page isn't here\. Let's get you back\.<\/p>/);
    assert.match(read('server/seo/html.ts'), /\.mascot-row \{/);
  });

  it('answers a search that matched nothing, on the public catalogues', () => {
    const catalogue = read('server/seo/cataloguePage.ts');
    const empty = catalogue.slice(catalogue.indexOf('function renderEmptyState'));
    assert.match(empty, /\/mascot\/thinking-192\.png/);
    assert.match(empty, /alt="Aionvia's cartoon character with a hand on his chin, thinking"/);
    assert.match(empty, /<p class="mascot-line">Nothing matched that\./);
  });

  it('is not drawn on the working screens', () => {
    for (const file of [
      'src/components/views/CVStudioView.tsx',
      'src/components/views/JobsView.tsx',
      'src/components/views/InterviewsView.tsx',
      'src/components/views/RoadmapView.tsx',
      'src/components/views/SettingsView.tsx',
      'src/components/views/DashboardView.tsx',
    ]) {
      assert.equal(mascotAppearances(read(file)), 0, `${file} draws the character`);
    }
  });
});
