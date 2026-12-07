// Shared constants and small helpers.
export const WIDE = "(min-width: 1200px)";
export const COMPACT = "(max-width: 899.98px)";
export const KEY = {
  sidebar: "hk:sidebar",
  chat: "hk:chat",
  theme: "hk:theme",
  accent: "hk:accent",
  textSize: "hk:text-size",
  density: "hk:density",
  listWidth: "hk:list-width",
};
export const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), summary';

/** localStorage that never throws (private mode, blocked storage). */
export const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* unavailable */ } },
};

export const mq = (q) => window.matchMedia(q);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export const root = document.documentElement;

/** Shell layout mode from the viewport width: "wide" ≥1200px, "medium", "compact" <900px. */
export const mode = () => (mq(WIDE).matches ? "wide" : mq(COMPACT).matches ? "compact" : "medium");

/** True while focus is in a text field, where single-key shortcuts must not fire. */
export const isTyping = (t) => t instanceof Element && !!t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');

/** True while a modal dialog or popover is open; it owns Escape and other keys. */
export function overlayOpen() {
  try { return !!document.querySelector("dialog:modal, :popover-open"); } catch { return !!document.querySelector("dialog[open]"); }
}
