/**
 * Aionvia — mascot asset pipeline.
 * -----------------------------------------------------------------------------
 * Turns the supplied character poses into the files the product draws:
 *
 *   src/assets/mascot/source/chibi-NN-<pose>.png  ->  public/mascot/<pose>-128.png
 *                                                ->  public/mascot/<pose>-192.png
 *
 * The drawings are never redrawn, recoloured or restretched. The only
 * operations applied are:
 *
 *   1. trimming the transparent margin the drawing was exported with, so the
 *      character is the same visual size from one pose to the next,
 *   2. padding it back into a square with an even margin, and
 *   3. proportional resizing to the two widths the interface asks for.
 *
 * The product draws the character at no more than about 120 CSS pixels, so a
 * standard display takes the 128 file and a high-density display takes the 192
 * one; nothing ships the full-size source into a page.
 *
 * Run with:  npm run mascot
 */

import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE_DIR = path.join(ROOT, 'src', 'assets', 'mascot', 'source');
const OUT_DIR = path.join(ROOT, 'public', 'mascot');

/** The widths the interface asks for. */
const WIDTHS = [128, 192];

/** How much of the square the figure itself fills, after trimming. */
const FIGURE_SHARE = 0.92;

/** A 192-colour palette is indistinguishable at this size and a quarter of the bytes. */
const PALETTE_COLOURS = 192;

const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

async function buildOne(file) {
  const pose = file.replace(/^chibi-\d\d-/, '').replace(/\.png$/, '');
  const trimmed = sharp(path.join(SOURCE_DIR, file)).trim({ threshold: 1 });
  const { width, height } = await trimmed.metadata();
  const side = Math.max(width ?? 0, height ?? 0);

  for (const width of WIDTHS) {
    const figure = Math.round(width * FIGURE_SHARE);
    const margin = Math.round((width - figure) / 2);
    await sharp(path.join(SOURCE_DIR, file))
      .trim({ threshold: 1 })
      .resize(figure, figure, { fit: 'contain', background: TRANSPARENT })
      .extend({
        top: margin,
        bottom: width - figure - margin,
        left: margin,
        right: width - figure - margin,
        background: TRANSPARENT,
      })
      .png({ palette: true, colours: PALETTE_COLOURS, compressionLevel: 9, effort: 10 })
      .toFile(path.join(OUT_DIR, `${pose}-${width}.png`));
  }

  console.log(`${pose}: ${side}px source -> ${WIDTHS.join('px, ')}px`);
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const files = (await readdir(SOURCE_DIR)).filter((file) => file.endsWith('.png')).sort();
  if (files.length === 0) {
    throw new Error(`no source poses in ${SOURCE_DIR}`);
  }
  for (const file of files) {
    await buildOne(file);
  }
  console.log(`${files.length} poses written to ${path.relative(ROOT, OUT_DIR)}`);
}

await main();
