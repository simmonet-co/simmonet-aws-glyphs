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

## How it is consumed, and the assumption that makes

Both consumers link it with a relative `file:` path:

```jsonc
// illawarra-warnings/package.json
"@simmonet/aws-glyphs": "file:../simmonet-aws-glyphs"
// simmonet-homehub/homehub/apps/web/package.json
"@simmonet/aws-glyphs": "file:../../../../simmonet-aws-glyphs"
```

**That assumes all three repositories are checked out side by side**, which they
are on the devbox, and which is where both consumers are built and deployed
from. A clone of either repo on its own will not install.

A git dependency was tried first and is the more portable answer. It does not
work here: pnpm names its store directory after the git URL, the pinned commit
puts a `#` in that name, and Vite reads the `#` as a URL fragment and truncates
the path. The Vite *build* is fine; only the test runner breaks. That is a lot
of friction to buy portability neither deploy needs.

This repository is still the canonical home — pushed, backed up, and clonable —
and moving to a git dependency later is a one-line change in each consumer if
the deployment model ever stops being "built on the devbox".

## Changing the artwork

1. Edit `src/index.js`. Nothing else defines these shapes.
2. In `illawarra-warnings`: `python3 tools/generate-glyphs.py` to re-rasterise
   the notification PNGs and app icons, then `npx wrangler deploy`.
3. In `simmonet-homehub`: rebuild and deploy. It renders the data directly and
   needs no generation step.

Render a contact sheet and **look at it**. Two glyphs have been wrong here and
both were only caught by looking: a flame drawn in polar coordinates that came
out as a ring, and five glyphs drawn too small that all read as "a triangle with
something in it".
