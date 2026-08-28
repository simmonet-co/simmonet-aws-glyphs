/**
 * The Australian Warning System triangle and its five glyphs, defined once.
 *
 * Shape data rather than components — see the README for why. Everything here
 * is on a 24-unit grid, so these sit beside the other inline icons in this
 * estate at a fraction of the weight.
 *
 * Source: Guideline 2: Warnings Republishers (AIDR 2021), CC BY 4.0.
 */

/** §4.1, verbatim from the design guidelines. */
export const AWS_COLOURS = {
  advice: '#fbe032',
  'watch-act': '#ff7900',
  emergency: '#d6001c',
};

/** Five, not six. Cyclone is skipped: not a hazard at this latitude. */
export const HAZARD_KINDS = ['fire', 'storm', 'flood', 'heat', 'other'];

export const HAZARD_LEVELS = ['advice', 'watch-act', 'emergency'];

/**
 * The triangle itself, with rounded corners as the official mark has them.
 *
 * Black always outlines it. A bare polygon is the usual approximation and reads
 * as a warning sign from a clip-art set rather than as the standard.
 */
export const TRIANGLE_PATH =
  'M12 3.2c.62 0 1.2.33 1.51.87l8.1 14.02c.62 1.07-.15 2.41-1.39 2.41H3.78' +
  'c-1.24 0-2.01-1.34-1.39-2.41l8.1-14.02c.31-.54.89-.87 1.51-.87Z';

export const TRIANGLE_STROKE = '#000000';
export const TRIANGLE_STROKE_WIDTH = 1.5;

/**
 * Black on yellow and orange, white on red.
 *
 * The part people get wrong by keeping the glyph one colour throughout, which
 * fails on red.
 */
export function glyphColour(level) {
  return level === 'emergency' ? '#ffffff' : '#000000';
}

/**
 * The glyph interiors, as primitives every renderer can walk.
 *
 * Drawn large and low, filling the triangle's lower two-thirds. An earlier
 * version kept them small and centred and all five read as "a triangle with
 * something in it" — worse than no glyph, because it looks like information and
 * carries none. The apex is empty in the official artwork, so a glyph centred
 * on the whole triangle floats.
 */
export const GLYPH_SHAPES = {
  // A flame. Asymmetric on purpose — a symmetrical one reads as a leaf.
  fire: [
    {
      type: 'path',
      d: 'M12.4 8.5c.4 1.7-.5 2.5-1.4 3.4-1 1-2 2-2 3.8a3.9 3.9 0 0 0 7.8.2c0-1.6-.7-3-1.7-4.2-.2.9-.7 1.5-1.3 1.7.4-1.9-.1-3.7-1.4-4.9Z',
    },
  ],
  // A cloud with a bolt below it. The bolt is what separates this from fog.
  storm: [
    { type: 'path', d: 'M9 13.6a2.1 2.1 0 0 1 .3-4.2 3.2 3.2 0 0 1 6.1-.5 2 2 0 0 1 .3 4.1l-.2.6H9.2Z' },
    { type: 'path', d: 'M12.9 14.4h2.2l-3.9 4.6 1-3h-2l3-3.4Z' },
  ],
  // A house above a wave. Both halves are needed: the house alone is "home",
  // the wave alone is "surf".
  flood: [
    { type: 'path', d: 'M12 8.2 16.8 12.3h-1.5v2.6H8.7v-2.6H7.2Z' },
    {
      type: 'path',
      d: 'M6.4 16c1.1 0 1.1.9 2.2.9s1.1-.9 2.2-.9 1.1.9 2.2.9 1.1-.9 2.2-.9 1.1.9 2.2.9v1.8c-1.1 0-1.1-.9-2.2-.9s-1.1.9-2.2.9-1.1-.9-2.2-.9-1.1.9-2.2.9-1.1-.9-2.2-.9Z',
    },
  ],
  /*
   * A sun with rays, deliberately unlike the flame.
   *
   * Heat and fire danger arrive on the same days and their instructions
   * contradict — *stay inside* against *leave bush fire risk areas* — so
   * rendering both as one generic triangle would make a display look like it is
   * arguing with itself.
   */
  heat: [
    { type: 'circle', cx: 12, cy: 13.6, r: 2.9 },
    {
      type: 'stroke',
      d: 'M12 7.9v1.9M12 17.4v1.9M6.3 13.6h1.9M15.8 13.6h1.9M8 9.6l1.35 1.35M14.65 16.25 16 17.6M16 9.6l-1.35 1.35M9.35 16.25 8 17.6',
      width: 1.6,
      linecap: 'round',
    },
  ],
  // An exclamation mark: the national set's catch-all, and what tsunami uses
  // because it has no icon of its own.
  other: [
    { type: 'rect', x: 10.9, y: 8.4, width: 2.2, height: 6.6, rx: 1.1 },
    { type: 'circle', cx: 12, cy: 17.3, r: 1.35 },
  ],
};

/** One shape as an SVG element string. */
function shapeToSvg(shape, colour) {
  switch (shape.type) {
    case 'path':
      return `<path d="${shape.d}" fill="${colour}"/>`;
    case 'circle':
      return `<circle cx="${shape.cx}" cy="${shape.cy}" r="${shape.r}" fill="${colour}"/>`;
    case 'rect':
      return `<rect x="${shape.x}" y="${shape.y}" width="${shape.width}" height="${shape.height}" rx="${shape.rx}" fill="${colour}"/>`;
    case 'stroke':
      return `<path d="${shape.d}" stroke="${colour}" stroke-width="${shape.width}" stroke-linecap="${shape.linecap ?? 'butt'}" fill="none"/>`;
    default:
      // A shape type nothing renders is a mistake in this file, not in a caller.
      throw new Error(`unknown glyph shape: ${String(shape.type)}`);
  }
}

/**
 * One AWS triangle as a standalone SVG document.
 *
 * `standalone` adds the xmlns, which a file needs and an inline fragment does
 * not — the rasteriser reads files, the page inlines fragments.
 */
export function hazardSvg(kind, level, options = {}) {
  const size = options.size ?? 38;
  const colour = glyphColour(level);
  const shapes = (GLYPH_SHAPES[kind] ?? GLYPH_SHAPES.other)
    .map((s) => shapeToSvg(s, colour))
    .join('');
  const attrs =
    `width="${size}" height="${size}" viewBox="0 0 24 24"` +
    (options.standalone ? ' xmlns="http://www.w3.org/2000/svg"' : '') +
    (options.className ? ` class="${options.className}"` : '') +
    (options.standalone ? '' : ` role="img" aria-label="${String(level).replace('-', ' ')} — ${kind}"`);

  return (
    `<svg ${attrs}>` +
    `<path d="${TRIANGLE_PATH}" fill="${AWS_COLOURS[level]}" ` +
    `stroke="${TRIANGLE_STROKE}" stroke-width="${TRIANGLE_STROKE_WIDTH}"/>` +
    shapes +
    `</svg>`
  );
}
