# @simmonet/aws-glyphs

The Australian Warning System triangle and its five glyphs, defined once.

## Why this exists

The same artwork was being maintained in four places: SVG strings in the
warnings Worker, a React component in HomeHub, fifteen notification PNGs, and
the PWA app icon. Two of those were in different repositories that deploy
separately.

That is worse than ordinary duplication, because **the entire argument for
adopting a national standard is that the same warning looks the same
everywhere** — on the kitchen wall, on a phone, on the ABC and on a roadside
sign. Four hand-maintained copies quietly undo the thing they exist to provide.

## Deliberately not a rendering library

This ships **shape data**, not components. No React, no JSX, no build step, no
peer dependencies — plain ESM and a `.d.ts`.

Each consumer renders the same data in its own idiom:

| Consumer | Renders as |
|---|---|
| `illawarra-warnings` — the served page | SVG string, via `hazardSvg()` |
| `illawarra-warnings` — notifications, app icon | PNG, rasterised from `hazardSvg()` |
| `simmonet-homehub` — Kitchen and Console | React elements from `GLYPH_SHAPES` |

A React component here would force a JSX build and a peer dependency on a
package the Cloudflare Worker also imports. Shape data costs neither and drifts
no more easily.

## What is fixed by the standard

Three hex values and a black-outlined triangle (AIDR design guidelines):

| Token | Hex | Level |
|---|---|---|
| Hazard yellow | `#fbe032` | Advice |
| Hazard orange | `#ff7900` | Watch and Act |
| Hazard red | `#d6001c` | Emergency Warning |

The glyph is **black on yellow and orange, white on red** — the part most often
got wrong by keeping it one colour, which fails on red.

**Size is not an escalation cue.** All three tiers are the same dimensions in
the official artwork. Colour carries the level; making red bigger teaches people
to read size, which fails the moment they see a correctly-sized one elsewhere.

Five glyphs, not six: **Fire, Storm, Flood, Heat, Other**. Cyclone is in the
national set and is skipped — it is not a hazard at this latitude. Tsunami has
no icon of its own and uses Other.

Source: Guideline 2: Warnings Republishers (AIDR 2021), CC BY 4.0.
