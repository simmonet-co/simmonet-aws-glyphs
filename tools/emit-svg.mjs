/**
 * Emit every raster-bound SVG to a directory, for the PNG step to rasterise.
 *
 * Node writes the SVG because the shapes live in JavaScript; Python rasterises
 * because that is where cairosvg is. Splitting it that way means the PNGs come
 * from the *same paths* the page and the Kitchen draw, rather than from a
 * second drawing that merely resembles them.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { AWS_COLOURS, HAZARD_KINDS, HAZARD_LEVELS, TRIANGLE_PATH, hazardSvg } from '../src/index.js';

const out = process.argv[2];
if (!out) throw new Error('usage: emit-svg.mjs <outdir>');
mkdirSync(out, { recursive: true });

let n = 0;
for (const kind of HAZARD_KINDS) {
  for (const level of HAZARD_LEVELS) {
    writeFileSync(
      join(out, `aws-${kind}-${level}.svg`),
      hazardSvg(kind, level, { size: 128, standalone: true }),
    );
    n += 1;
  }
}

/**
 * The installed app's icon.
 *
 * Orange rather than red: the icon is the app, not a tier, and a permanently
 * red icon would make the top tier mean nothing when it arrived. The maskable
 * variant is inset, because Android crops to whatever shape the launcher likes
 * and only the middle 80% is guaranteed.
 */
const appIcon = (size, maskable) => {
  const inset = maskable ? 3.2 : 0.6;
  const scale = (24 - inset * 2) / 24;
  return (
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">` +
    `<rect width="24" height="24" fill="#0a0e14"/>` +
    `<g transform="translate(${inset} ${inset}) scale(${scale})">` +
    `<path d="${TRIANGLE_PATH}" fill="${AWS_COLOURS['watch-act']}" stroke="#000000" stroke-width="1.5"/>` +
    `<rect x="10.9" y="8.4" width="2.2" height="6.6" rx="1.1" fill="#000000"/>` +
    `<circle cx="12" cy="17.3" r="1.35" fill="#000000"/>` +
    `</g></svg>`
  );
};

writeFileSync(join(out, 'icon-192.svg'), appIcon(192, false));
writeFileSync(join(out, 'icon-512.svg'), appIcon(512, false));
writeFileSync(join(out, 'icon-maskable.svg'), appIcon(512, true));

console.log(`  ${n} glyph SVGs + 3 icon SVGs -> ${out}`);
