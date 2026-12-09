// User preferences on <html>: light/dark mode, accent theme, text size, density.
// Saved per device; the HTML attributes are the product defaults.
import { KEY, store, mq, $$, root } from "./util.js";

const TEXT_SIZES = { sm: 0.9, md: 1, lg: 1.1 };
const ACCENT_NAME = /^[a-z][a-z0-9-]*$/;
const DEFAULT_ACCENT = "classic";
// Theme names before 0.5 map to the nearest current theme.
const ACCENT_ALIASES = { blue: "classic", teal: "sage", green: "sage", orange: "mocha", pink: "magenta" };
const canonical = (name) => ACCENT_ALIASES[name] ?? name;
const htmlAccent = canonical(root.dataset.accent || DEFAULT_ACCENT);
const htmlDensity = root.dataset.density || "comfortable";

function setDensityAttr(v) {
  if (v === "compact") root.dataset.density = "compact";
  else delete root.dataset.density;
}
function setAccentAttr(v) {
  if (v === DEFAULT_ACCENT) delete root.dataset.accent;
  else root.dataset.accent = v;
}

/** Apply saved choices before first paint (called when the script loads). */
export function applySaved() {
  const t = store.get(KEY.theme);
  if (t === "light" || t === "dark") root.dataset.theme = t;
  const a = store.get(KEY.accent);
  if (a && ACCENT_NAME.test(a)) setAccentAttr(canonical(a));
  const d = store.get(KEY.density);
  if (d === "compact" || d === "comfortable") setDensityAttr(d);
  const s = store.get(KEY.textSize);
  if (s in TEXT_SIZES) root.style.setProperty("--hk-text-scale", String(TEXT_SIZES[s]));
}

export const theme = {
  get() {
    const t = root.dataset.theme;
    if (t === "light" || t === "dark") return t;
    return mq("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  },
  /** "light" | "dark" | null (follow the OS). */
  set(t) {
    const explicit = t === "light" || t === "dark";
    if (explicit) root.dataset.theme = t;
    else delete root.dataset.theme;
    store.set(KEY.theme, explicit ? t : null);
    $$('[data-hk-action="theme-toggle"]').forEach((b) => b.setAttribute("aria-pressed", String(theme.get() === "dark")));
    syncPickers();
  },
};

export const accent = {
  get() { return canonical(root.dataset.accent || DEFAULT_ACCENT); },
  /** set(name) saves the user's choice; set(null) returns to the product default from the HTML. */
  set(name) {
    const value = name && ACCENT_NAME.test(name) ? canonical(name) : htmlAccent;
    setAccentAttr(value);
    store.set(KEY.accent, name && value !== htmlAccent ? value : null);
    syncPickers();
  },
};

export const textSize = {
  get() { const v = store.get(KEY.textSize); return v in TEXT_SIZES ? v : "md"; },
  /** "sm" | "md" | "lg". */
  set(v) {
    if (!(v in TEXT_SIZES)) v = "md";
    if (v === "md") root.style.removeProperty("--hk-text-scale");
    else root.style.setProperty("--hk-text-scale", String(TEXT_SIZES[v]));
    store.set(KEY.textSize, v === "md" ? null : v);
    syncPickers();
  },
};

export const density = {
  get() { return root.dataset.density === "compact" ? "compact" : "comfortable"; },
  /** "compact" | "comfortable" | null (product default from the HTML). */
  set(v) {
    const value = v === "compact" || v === "comfortable" ? v : htmlDensity;
    setDensityAttr(value);
    store.set(KEY.density, v && value !== htmlDensity ? value : null);
    syncPickers();
  },
};

/** Check the radio pickers that match the current values. */
export function syncPickers() {
  const checked = { "data-hk-accent": accent.get(), "data-hk-mode": root.dataset.theme || "system", "data-hk-text-size": textSize.get(), "data-hk-density": density.get() };
  for (const [attr, value] of Object.entries(checked)) $$(`input[${attr}]`).forEach((i) => { i.checked = i.value === value; });
}

/** change handler for <input type="radio" data-hk-accent|data-hk-mode|data-hk-text-size|data-hk-density>. */
export function onPickerChange(e) {
  const i = e.target;
  if (!i.matches?.("input:checked")) return;
  if (i.matches("[data-hk-accent]")) accent.set(i.value);
  else if (i.matches("[data-hk-mode]")) theme.set(i.value === "system" ? null : i.value);
  else if (i.matches("[data-hk-text-size]")) textSize.set(i.value);
  else if (i.matches("[data-hk-density]")) density.set(i.value);
}

/** Keep other tabs in sync when a preference changes. */
export function onStorage(e) {
  if (e.key === KEY.theme) theme.set(e.newValue);
  else if (e.key === KEY.accent) { setAccentAttr(e.newValue && ACCENT_NAME.test(e.newValue) ? canonical(e.newValue) : htmlAccent); syncPickers(); }
  else if (e.key === KEY.textSize) textSize.set(e.newValue || "md");
  else if (e.key === KEY.density) { setDensityAttr(e.newValue || htmlDensity); syncPickers(); }
}
