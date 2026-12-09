// Shared token loader for hkaiservice build scripts. No dependencies.
// Reads DTCG 2025.10 token files, resolves aliases, converts values to CSS.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (f) => JSON.parse(readFileSync(path.join(ROOT, "tokens", f), "utf8"));

// Flatten a DTCG tree into Map<path, {type, value, description}>, inheriting $type from groups.
export function flatten(tree, prefix = [], inheritedType, out = new Map()) {
  const type = tree.$type ?? inheritedType;
  for (const [key, node] of Object.entries(tree)) {
    if (key.startsWith("$")) continue;
    const p = [...prefix, key];
    if (node && typeof node === "object" && "$value" in node) {
      out.set(p.join("."), { type: node.$type ?? type, value: node.$value, description: node.$description ?? "" });
    } else if (node && typeof node === "object") {
      flatten(node, p, type, out);
    }
  }
  return out;
}

export const DEFAULT_ACCENT = "classic";
// Old theme names (before 0.5) map to the nearest current theme.
export const ACCENT_ALIASES = { blue: "classic", teal: "sage", green: "sage", orange: "mocha", pink: "magenta" };
export function accentNames() {
  return Object.keys(read("accents.tokens.json").accent).filter((k) => !k.startsWith("$"));
}
export function accentDescription(name) {
  return read("accents.tokens.json").accent[name].$description ?? "";
}

// Load light and dark token maps with one accent theme selected.
// theme.<mode>.<role> aliases point into accent.<name>.<mode>.<role>; semantic colors alias theme.*.
export function loadThemes(accent = DEFAULT_ACCENT) {
  const accents = flatten(read("accents.tokens.json"));
  if (![...accents.keys()].some((k) => k.startsWith(`accent.${accent}.`))) throw new Error(`Unknown accent theme "${accent}"`);
  const selected = new Map();
  for (const [k, v] of accents) {
    const m = k.match(new RegExp(`^accent\\.${accent}\\.(light|dark)\\.(.+)$`));
    if (m) selected.set(`theme.${m[1]}.${m[2]}`, { type: "color", value: `{${k}}`, description: "" });
  }
  const base = new Map([
    ...flatten(read("palette.tokens.json")),
    ...accents,
    ...selected,
    ...flatten(read("foundation.tokens.json")),
    ...flatten(read("color.light.tokens.json")),
  ]);
  const dark = new Map(base);
  for (const [k, v] of flatten(read("color.dark.tokens.json"))) {
    dark.set(k, { ...v, description: v.description || base.get(k)?.description || "" });
  }
  return { light: base, dark };
}

const ALIAS = /^\{([^}]+)\}$/;

// A derived color: { "mix": ["{a}", "{b}", t] } is a mixed toward b by t (0..1) in OKLab.
// Tints and shades are computed from the base palette, so they don't add palette entries.
function mixColors(a, b, t) {
  const lab = ({ components: [L, C, H] }) => [L, C * Math.cos((H * Math.PI) / 180), C * Math.sin((H * Math.PI) / 180)];
  const [x, y] = [lab(a), lab(b)];
  const [L, A, B] = x.map((v, i) => v + (y[i] - v) * t);
  const C = Math.hypot(A, B);
  const H = C < 1e-4 ? (a.components[1] > b.components[1] ? a : b).components[2] : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
  const r = (n, d = 4) => Math.round(n * 10 ** d) / 10 ** d;
  return { colorSpace: "oklch", components: [r(L), r(C), r(H, 2)] };
}

export function resolve(tokens, value, seen = []) {
  if (value && typeof value === "object" && Array.isArray(value.mix)) {
    const [a, b, t] = value.mix;
    return mixColors(resolve(tokens, a, seen), resolve(tokens, b, seen), t);
  }
  if (typeof value === "string") {
    const m = value.match(ALIAS);
    if (!m) return value;
    const ref = m[1];
    if (seen.includes(ref)) throw new Error(`Alias cycle: ${[...seen, ref].join(" -> ")}`);
    const t = tokens.get(ref);
    if (!t) throw new Error(`Unknown alias {${ref}}`);
    return resolve(tokens, t.value, [...seen, ref]);
  }
  if (Array.isArray(value)) return value.map((v) => resolve(tokens, v, seen));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(tokens, v, seen)]));
  }
  return value;
}

// ---------- color math (CSS Color 4 OKLab -> sRGB) ----------
export function oklchToLinearSrgb([L, C, H]) {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}
const gamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const clip = (c) => Math.min(1, Math.max(0, c));

export function inGamut(color) {
  return oklchToLinearSrgb(color.components).every((c) => c >= -0.0005 && c <= 1.0005);
}
export function toHex(color) {
  const rgb = oklchToLinearSrgb(color.components).map((c) => Math.round(clip(gamma(clip(c))) * 255));
  const hex = "#" + rgb.map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase();
  const a = color.alpha ?? 1;
  return a < 1 ? hex + Math.round(a * 255).toString(16).padStart(2, "0").toUpperCase() : hex;
}
export function luminance(color) {
  const [r, g, b] = oklchToLinearSrgb(color.components).map(clip);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

// ---------- CSS serialisation ----------
const num = (n) => String(Math.round(n * 10000) / 10000);
const dim = (d) => (d.value === 0 ? "0" : `${num(d.value)}${d.unit}`);
const fontStack = (f) => (Array.isArray(f) ? f : [f]).map((s) => (/[\s]/.test(s) ? `"${s}"` : s)).join(", ");

export function cssValue(type, v) {
  switch (type) {
    case "color": {
      if (v.colorSpace !== "oklch") throw new Error(`Only oklch colors are supported, got ${v.colorSpace}`);
      const [L, C, H] = v.components;
      const a = v.alpha ?? 1;
      return `oklch(${num(L * 100)}% ${num(C)} ${num(H)}${a < 1 ? ` / ${num(a)}` : ""})`;
    }
    case "dimension": return dim(v);
    case "duration": return `${num(v.value)}${v.unit}`;
    case "cubicBezier": return `cubic-bezier(${v.map(num).join(", ")})`;
    case "fontFamily": return fontStack(v);
    case "fontWeight": case "number": return num(v);
    case "shadow":
      return (Array.isArray(v) ? v : [v])
        .map((s) => `${dim(s.offsetX)} ${dim(s.offsetY)} ${dim(s.blur)} ${dim(s.spread)} ${cssValue("color", s.color)}`)
        .join(", ");
    case "typography":
      return `${num(v.fontWeight)} ${dim(v.fontSize)}/${num(v.lineHeight)} ${fontStack(v.fontFamily)}`;
    default: throw new Error(`Unsupported token type ${type}`);
  }
}

export const cssVar = (p) => `--hk-${p.replaceAll(".", "-")}`;
export const isPublic = (p) => !/^(palette|accent|theme)\./.test(p);
