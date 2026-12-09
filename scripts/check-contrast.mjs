// WCAG 2.2 contrast gate for semantic color pairs, both themes. Exit 1 on failure.
import { loadThemes, accentNames, resolve, contrast, inGamut, DEFAULT_ACCENT } from "./lib/tokens.mjs";

// [foreground, background, minimum ratio, note]
const PAIRS = [
  // text on every background it can sit on
  ...["canvas", "surface", "sunken", "field", "control", "muted", "emphasis"].map((bg) => ["color.fg.default", `color.bg.${bg}`, 4.5]),
  ...["canvas", "surface", "field", "control", "muted"].map((bg) => ["color.fg.muted", `color.bg.${bg}`, 4.5]),
  ...["canvas", "surface", "field"].map((bg) => ["color.fg.subtle", `color.bg.${bg}`, 4.5]),
  ["color.fg.default", "color.bg.raised", 4.5],
  ["color.fg.inverse", "color.bg.inverse", 4.5],
  ["color.fg.on-accent", "color.accent.bg", 4.5],
  ["color.fg.on-accent", "color.accent.bg-hover", 4.5],
  ["color.fg.on-accent", "color.accent.bg-active", 4.5],
  ["color.fg.on-danger", "color.danger.bg", 4.5],
  ["color.fg.on-danger", "color.danger.bg-hover", 4.5],
  ["color.accent.fg", "color.bg.raised", 3], // selected nav icon
  ["color.accent.subtle-fg", "color.bg.canvas", 3],
  ["color.accent.fg", "color.bg.canvas", 4.5],
  ["color.accent.fg", "color.bg.surface", 4.5],
  ["color.accent.subtle-fg", "color.accent.subtle", 4.5],
  ["color.fg.default", "color.accent.subtle", 4.5],
  ["color.danger.fg", "color.bg.surface", 4.5],
  ["color.danger.fg", "color.bg.canvas", 4.5],
  ["color.danger.fg", "color.danger.subtle", 4.5],
  ["color.success.fg", "color.bg.surface", 4.5],
  ["color.success.fg", "color.success.subtle", 4.5],
  ["color.warning.fg", "color.bg.surface", 4.5],
  ["color.warning.fg", "color.warning.subtle", 4.5],
  // non-text: focus ring and primary fill must stand out from every background (WCAG 1.4.11)
  ["color.border.strong", "color.bg.surface", 3],
  ["color.bg.raised", "color.bg.control", 1.15],
  ["color.border.field", "color.bg.surface", 3, "dark"], // WCAG 1.4.11 field boundary (light uses filled style)
  ["color.bg.track", "color.bg.surface", 3, "dark"], // selected segment must stand out from its track
  ["color.border.focus", "color.bg.surface", 3],
  ["color.border.focus", "color.bg.canvas", 3],
  ["color.border.focus", "color.bg.field", 3],
  ["color.accent.bg", "color.bg.surface", 3],
  ["color.accent.bg", "color.bg.canvas", 3],
];

let failed = 0;
const rows = [];
const ACCENT_ONLY = (fg, bg) => /accent|focus|on-accent/.test(fg + bg);
for (const accent of accentNames()) {
for (const [mode, tokens] of Object.entries(loadThemes(accent))) {
  const name = `${accent}/${mode}`;
  for (const [path, t] of tokens) {
    if (accent !== DEFAULT_ACCENT && !path.startsWith(`accent.${accent}`)) continue;
    if (t.type === "color" && !inGamut(resolve(tokens, t.value))) {
      console.error(`✗ ${name}: ${path} is outside sRGB gamut`);
      failed++;
    }
  }
  for (const [fg, bg, min, only] of PAIRS) {
    if (only && only !== mode) continue;
    if (accent !== DEFAULT_ACCENT && !ACCENT_ONLY(fg, bg)) continue; // non-accent pairs are identical across themes
    const r = contrast(resolve(tokens, tokens.get(fg).value), resolve(tokens, tokens.get(bg).value));
    // Truncate, never round up: 4.49 must fail a 4.5 gate.
    const shown = Math.floor(r * 100) / 100;
    const ok = shown >= min;
    if (!ok) failed++;
    rows.push(`${ok ? "✓" : "✗"} ${name.padEnd(14)} ${shown.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} on ${bg}`);
  }
}
}
console.log(rows.join("\n"));
if (failed) {
  console.error(`\n${failed} contrast/gamut check(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${rows.length} contrast checks passed.`);
