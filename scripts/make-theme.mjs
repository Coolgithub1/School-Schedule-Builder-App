// Builds the Material 3 colour tokens (src/theme/tokens.css) from the YuStudy brand palette.
//   node scripts/make-theme.mjs
// Tonal palettes come from Google's @material/material-color-utilities (HCT colour space, where
// "tone" = perceptual lightness). Key roles are pinned to the exact brand hex values; the
// generated tones fill in containers, surfaces and outlines so everything stays in-family.
// Direct file imports: the package index uses extensionless paths that only bundlers resolve,
// and its "exports" map hides subpaths, so plain Node needs the files by path
import { argbFromHex, hexFromArgb } from "../node_modules/@material/material-color-utilities/utils/string_utils.js"
import { Hct } from "../node_modules/@material/material-color-utilities/hct/hct.js"
import { TonalPalette } from "../node_modules/@material/material-color-utilities/palettes/tonal_palette.js"
import fs from "node:fs"
import path from "node:path"

const BRAND = {
  tangerine: "#F2542D", // main buttons, high load
  charcoal: "#2B2A2A", // text and structure
  marigold: "#F5B731", // moderate load and milestones
  periwinkle: "#6C5CE7", // recommendations
  alabaster: "#F4F3EE", // base canvas
}

const palette = (hex) => TonalPalette.fromInt(argbFromHex(hex))
const tone = (p, t) => hexFromArgb(p.tone(t))
const tangerine = palette(BRAND.tangerine)
const marigold = palette(BRAND.marigold)
const periwinkle = palette(BRAND.periwinkle)
const error = palette("#B3261E")
// Neutrals: a warm grey close to alabaster (HCT hue ~142, chroma ~3). Hue is nudged towards
// yellow and chroma kept low so greys read warm rather than green, as M3 neutral palettes do.
const warmHue = (Hct.fromInt(argbFromHex(BRAND.alabaster)).hue + 60) / 2
const neutral = TonalPalette.fromHueAndChroma(warmHue, 2)
const neutralVariant = TonalPalette.fromHueAndChroma(warmHue, 4)

const sys = {
  // Primary — tangerine fills; text on it is charcoal deepened to reach 4.5:1
  primary: BRAND.tangerine,
  "on-primary": "#1E1D1D",
  "primary-container": tone(tangerine, 90),
  "on-primary-container": tone(tangerine, 20),
  "inverse-primary": tone(tangerine, 80),
  // Secondary — charcoal (structure, classes)
  secondary: BRAND.charcoal,
  "on-secondary": "#FFFFFF",
  "secondary-container": tone(neutral, 90),
  "on-secondary-container": BRAND.charcoal,
  // Tertiary — periwinkle (recommendations, study time)
  tertiary: BRAND.periwinkle,
  "on-tertiary": "#FFFFFF",
  "tertiary-container": tone(periwinkle, 92),
  "on-tertiary-container": tone(periwinkle, 25),
  // Error
  error: tone(error, 40),
  "on-error": "#FFFFFF",
  "error-container": tone(error, 90),
  "on-error-container": tone(error, 10),
  // Surfaces — alabaster canvas, white cards
  background: BRAND.alabaster,
  "on-background": BRAND.charcoal,
  surface: BRAND.alabaster,
  "on-surface": BRAND.charcoal,
  "surface-variant": tone(neutralVariant, 90),
  "on-surface-variant": tone(neutralVariant, 35),
  "surface-dim": tone(neutral, 87),
  "surface-bright": tone(neutral, 98),
  "surface-container-lowest": "#FFFFFF",
  "surface-container-low": tone(neutral, 97),
  "surface-container": tone(neutral, 94),
  "surface-container-high": tone(neutral, 92),
  "surface-container-highest": tone(neutral, 90),
  "inverse-surface": BRAND.charcoal,
  "inverse-on-surface": BRAND.alabaster,
  outline: tone(neutralVariant, 55),
  "outline-variant": tone(neutralVariant, 86),
  shadow: "#000000",
  scrim: "#000000",
}

// Brand extended colours (M3 "custom colors") for load levels and event types
const ext = {
  "marigold": BRAND.marigold,
  "on-marigold": BRAND.charcoal,
  "marigold-container": tone(marigold, 92),
  "on-marigold-container": tone(marigold, 25),
  "tangerine-container-soft": tone(tangerine, 95),
}

// ---------- Dark scheme (M3 dark roles: surfaces at tones 4–24, content at 80–90) ----------
// Brand fills keep their exact hex; charcoal and alabaster swap roles so "structure" turns
// light on a near-black canvas (the Bauhaus inversion), and tone ramps flip (tone T → 100 − T).
const darkSys = {
  primary: BRAND.tangerine,
  "on-primary": "#1E1D1D",
  "primary-container": tone(tangerine, 30),
  "on-primary-container": tone(tangerine, 90),
  "inverse-primary": tone(tangerine, 40),
  secondary: tone(neutral, 90),
  "on-secondary": tone(neutral, 10),
  "secondary-container": tone(neutral, 30),
  "on-secondary-container": tone(neutral, 90),
  tertiary: BRAND.periwinkle,
  "on-tertiary": "#FFFFFF",
  "tertiary-container": tone(periwinkle, 30),
  "on-tertiary-container": tone(periwinkle, 90),
  error: tone(error, 80),
  "on-error": tone(error, 20),
  "error-container": tone(error, 30),
  "on-error-container": tone(error, 90),
  background: tone(neutral, 6),
  "on-background": tone(neutral, 90),
  surface: tone(neutral, 6),
  "on-surface": tone(neutral, 90),
  "surface-variant": tone(neutralVariant, 30),
  "on-surface-variant": tone(neutralVariant, 80),
  "surface-dim": tone(neutral, 6),
  "surface-bright": tone(neutral, 24),
  "surface-container-lowest": tone(neutral, 4),
  "surface-container-low": tone(neutral, 10),
  "surface-container": tone(neutral, 12),
  "surface-container-high": tone(neutral, 17),
  "surface-container-highest": tone(neutral, 22),
  "inverse-surface": tone(neutral, 90),
  "inverse-on-surface": tone(neutral, 20),
  outline: tone(neutralVariant, 60),
  "outline-variant": tone(neutralVariant, 30),
  shadow: "#000000",
  scrim: "#000000",
}
const darkExt = {
  "marigold": BRAND.marigold,
  "on-marigold": BRAND.charcoal,
  "marigold-container": tone(marigold, 30),
  "on-marigold-container": tone(marigold, 90),
  "tangerine-container-soft": tone(tangerine, 20),
}
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ")
const RAMP = [10, 20, 30, 40, 50, 60, 70, 80, 85, 90, 92, 94, 95, 96, 98]
const ramp = (flip) =>
  RAMP.flatMap((t) => {
    const at = flip ? 100 - t : t
    return [
      `  --yu-n${t}: ${tone(neutral, at)};`,
      `  --yu-nv${t}: ${tone(neutralVariant, at)};`,
      `  --yu-t${t}: ${tone(tangerine, at)};`,
      `  --yu-m${t}: ${tone(marigold, at)};`,
      `  --yu-p${t}: ${tone(periwinkle, at)};`,
      `  --yu-e${t}: ${tone(error, at)};`,
    ]
  })
const darkInk = tone(neutral, 92)
const darkCanvas = tone(neutral, 10)

const lines = [
  "/* Generated by scripts/make-theme.mjs from the YuStudy palette — do not edit by hand. */",
  ":root {",
  "  color-scheme: light;",
  ...Object.entries(sys).map(([k, v]) => `  --md-sys-color-${k}: ${v};`),
  ...Object.entries(ext).map(([k, v]) => `  --yu-${k}: ${v};`),
  ...Object.entries(BRAND).map(([k, v]) => `  --yu-${k}: ${v};`),
  // RGB triplets for translucent ink/canvas (state layers, overlays)
  `  --yu-ink-rgb: ${rgb(BRAND.charcoal)};`,
  `  --yu-canvas-rgb: ${rgb(BRAND.alabaster)};`,
  // Text on bright brand fills (marigold, tangerine) stays charcoal in both themes
  `  --yu-on-bright: ${BRAND.charcoal};`,
  // Tone ramps used by the stylesheet (tone 0 = black, 100 = white)
  ...ramp(false),
  "}",
  "",
  ':root[data-theme="dark"] {',
  "  color-scheme: dark;",
  ...Object.entries(darkSys).map(([k, v]) => `  --md-sys-color-${k}: ${v};`),
  ...Object.entries(darkExt).map(([k, v]) => `  --yu-${k}: ${v};`),
  `  --yu-charcoal: ${darkInk};`,
  `  --yu-alabaster: ${darkCanvas};`,
  `  --yu-ink-rgb: ${rgb(darkInk)};`,
  `  --yu-canvas-rgb: ${rgb(darkCanvas)};`,
  ...ramp(true),
  "}",
  "",
]
const out = path.resolve(import.meta.dirname, "../src/theme/tokens.css")
fs.writeFileSync(out, lines.join("\n"))
console.log(`✓ ${path.relative(process.cwd(), out)} (${Object.keys(sys).length} M3 roles, light + dark)`)
