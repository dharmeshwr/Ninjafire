/**
 * The Liquid Glass variants Apple showed (as described in the ekino article),
 * expressed as settings for this playground.
 */
export type GlassSettings = {
  width: number;
  height: number;
  radius: number;
  scale: number;
  blur: number;
  bezel: number;
  chroma: number;
  tint: number;
  lens: boolean;
};

export const PRESETS = [
  { value: "custom", label: "Custom" },
  { value: "toolbar", label: "Toolbar (Safari)" },
  { value: "clear", label: "Clear" },
  { value: "magnifier", label: "Magnifier" },
  { value: "frosted", label: "Frosted (TV app)" },
  { value: "call", label: "Call buttons" },
] as const;

export type Preset = (typeof PRESETS)[number]["value"];

export const PRESET_SETTINGS: Record<
  Exclude<Preset, "custom">,
  GlassSettings
> = {
  // Floating pill bar: light blur + tint, refraction along the rounded ends
  toolbar: {
    width: 420,
    height: 64,
    radius: 32,
    scale: 70,
    blur: 2,
    bezel: 8,
    chroma: 0,
    tint: 0.35,
    lens: false,
  },
  // Fully transparent: no blur, no tint, only the bending edges show it's there
  clear: {
    width: 320,
    height: 200,
    radius: 48,
    scale: 120,
    blur: 0,
    bezel: 14,
    chroma: 2,
    tint: 0,
    lens: false,
  },
  // Text-selection loupe: whole area zoomed, not just the edges
  magnifier: {
    width: 180,
    height: 180,
    radius: 90,
    scale: 60,
    blur: 0,
    bezel: 0,
    chroma: 0,
    tint: 0.05,
    lens: true,
  },
  // Heavy blur and strong distortion, content is barely legible behind it
  frosted: {
    width: 360,
    height: 240,
    radius: 36,
    scale: 160,
    blur: 8,
    bezel: 24,
    chroma: 0,
    tint: 0.2,
    lens: false,
  },
  // Circular buttons: symmetric border distortion with a little color fringe
  call: {
    width: 88,
    height: 88,
    radius: 44,
    scale: 90,
    blur: 1,
    bezel: 10,
    chroma: 3,
    tint: 0.25,
    lens: false,
  },
};
