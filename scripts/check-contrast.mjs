// WCAG 2.2 contrast gate for semantic color pairs, both themes. Exit 1 on failure.
import { loadThemes, resolve, contrast, inGamut } from "./lib/tokens.mjs";

// [foreground, background, minimum ratio, note]
const PAIRS = [
  ["color.fg.default", "color.bg.canvas", 4.5],
  ["color.fg.default", "color.bg.surface", 4.5],
  ["color.fg.default", "color.bg.sunken", 4.5],
  ["color.fg.default", "color.bg.muted", 4.5],
  ["color.fg.default", "color.bg.emphasis", 4.5],
  ["color.fg.muted", "color.bg.surface", 4.5],
  ["color.fg.muted", "color.bg.sunken", 4.5],
  ["color.fg.muted", "color.bg.muted", 4.5],
  ["color.fg.subtle", "color.bg.surface", 4.5],
  ["color.fg.subtle", "color.bg.sunken", 4.5],
  ["color.fg.inverse", "color.bg.inverse", 4.5],
  ["color.fg.on-accent", "color.accent.bg", 4.5],
  ["color.fg.on-accent", "color.accent.bg-hover", 4.5],
  ["color.fg.on-accent", "color.danger.bg", 4.5],
  ["color.fg.on-accent", "color.danger.bg-hover", 4.5],
  ["color.accent.fg", "color.bg.surface", 4.5],
  ["color.accent.fg", "color.bg.sunken", 4.5],
  ["color.accent.subtle-fg", "color.accent.subtle", 4.5],
  ["color.fg.default", "color.accent.subtle", 4.5],
  ["color.danger.fg", "color.bg.surface", 4.5],
  ["color.danger.fg", "color.danger.subtle", 4.5],
  ["color.success.fg", "color.bg.surface", 4.5],
  ["color.success.fg", "color.success.subtle", 4.5],
  ["color.warning.fg", "color.bg.surface", 4.5],
  ["color.warning.fg", "color.warning.subtle", 4.5],
  ["color.border.strong", "color.bg.surface", 3],
  ["color.border.strong", "color.bg.sunken", 3],
  ["color.border.focus", "color.bg.surface", 3],
  ["color.border.focus", "color.bg.sunken", 3],
  ["color.accent.bg", "color.bg.surface", 3],
];

let failed = 0;
const rows = [];
for (const [name, tokens] of Object.entries(loadThemes())) {
  for (const [path, t] of tokens) {
    if (t.type === "color" && !inGamut(resolve(tokens, t.value))) {
      console.error(`✗ ${name}: ${path} is outside sRGB gamut`);
      failed++;
    }
  }
  for (const [fg, bg, min] of PAIRS) {
    const r = contrast(resolve(tokens, tokens.get(fg).value), resolve(tokens, tokens.get(bg).value));
    // Truncate, never round up: 4.49 must fail a 4.5 gate.
    const shown = Math.floor(r * 100) / 100;
    const ok = shown >= min;
    if (!ok) failed++;
    rows.push(`${ok ? "✓" : "✗"} ${name.padEnd(5)} ${shown.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} on ${bg}`);
  }
}
console.log(rows.join("\n"));
if (failed) {
  console.error(`\n${failed} contrast/gamut check(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${rows.length} contrast checks passed.`);
