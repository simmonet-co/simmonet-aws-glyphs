export type HazardKind = 'fire' | 'storm' | 'flood' | 'heat' | 'other';
export type HazardLevel = 'advice' | 'watch-act' | 'emergency';

export type GlyphShape =
  | { readonly type: 'path'; readonly d: string }
  | { readonly type: 'circle'; readonly cx: number; readonly cy: number; readonly r: number }
  | {
      readonly type: 'rect';
      readonly x: number;
      readonly y: number;
      readonly width: number;
      readonly height: number;
      readonly rx: number;
    }
  | {
      readonly type: 'stroke';
      readonly d: string;
      readonly width: number;
      readonly linecap?: 'round' | 'butt' | 'square';
    };

export declare const AWS_COLOURS: Readonly<Record<HazardLevel, string>>;
export declare const HAZARD_KINDS: readonly HazardKind[];
export declare const HAZARD_LEVELS: readonly HazardLevel[];
export declare const TRIANGLE_PATH: string;
export declare const TRIANGLE_STROKE: string;
export declare const TRIANGLE_STROKE_WIDTH: number;
export declare const GLYPH_SHAPES: Readonly<Record<HazardKind, readonly GlyphShape[]>>;

export declare function glyphColour(level: HazardLevel): string;

export declare function hazardSvg(
  kind: HazardKind,
  level: HazardLevel,
  options?: {
    readonly size?: number;
    /** Adds the xmlns, for a file rather than an inline fragment. */
    readonly standalone?: boolean;
    readonly className?: string;
  },
): string;
