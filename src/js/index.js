/* hkaiservice behavior. Vanilla JS, no dependencies. Load with <script src="hk.js" defer>.
   Everything is opt-in through data attributes; see docs/shell.md and docs/components/*.md.
   Source modules live in src/js/; scripts/build.mjs bundles them into dist/hk.js. */
import { state } from "./state.js";
import { announce } from "./announce.js";
import { applySaved, theme, accent, textSize, density, syncPickers, onPickerChange, onStorage } from "./prefs.js";
import { initShell, toggleNav, openDrawer, closeDrawer, setChatOpen, expandSheet, collapseSheet, openDetail, closeDetail } from "./shell.js";
import { initChatLog, initComposers, scrollChatToEnd } from "./chat.js";
import { initTabs } from "./tabs.js";
import { openDialog, initDialogs } from "./dialogs.js";
import { initMenus } from "./menus.js";
import { initTooltips, toast } from "./feedback.js";
import { copyText, onCopyClick } from "./copy.js";
import { shortcuts, onShortcut, onEscape, syncModKeys } from "./keyboard.js";
import { initPalettes, openPalette } from "./palette.js";
import { KEY, store, mq } from "./util.js";

// Apply saved theme, accent, density and text size before first paint.
applySaved();

/** data-hk-action="…" and data-hk-dialog-open="id" buttons. */
function onClick(e) {
  const copyBtn = e.target.closest("[data-hk-copy]");
  if (copyBtn) { e.preventDefault(); onCopyClick(copyBtn); return; }
  const el = e.target.closest("[data-hk-action], [data-hk-dialog-open]");
  if (!el) return;
  if (el.dataset.hkDialogOpen) { openDialog(document.getElementById(el.dataset.hkDialogOpen)); return; }
  const { shell } = state;
  switch (el.dataset.hkAction) {
    case "nav-toggle": toggleNav(el); break;
    case "nav-close": closeDrawer(); break;
    case "chat-toggle": setChatOpen(shell?.dataset.chat === "closed"); break;
    case "sheet-toggle": shell?.dataset.sheet === "expanded" ? collapseSheet() : expandSheet(); break;
    case "chat-jump": scrollChatToEnd(true); break;
    case "theme-toggle": theme.set(theme.get() === "dark" ? "light" : "dark"); break;
    case "palette-open": openPalette(el.dataset.hkTarget ? document.getElementById(el.dataset.hkTarget) : undefined); break;
    case "shortcuts-open": shortcuts.show(); break;
    case "detail-back":
    case "detail-close": {
      // Let the app route first; it can call preventDefault() and handle navigation itself.
      const ev = new CustomEvent("hk:detail-close", { cancelable: true, bubbles: true });
      if ((shell || document).dispatchEvent(ev)) closeDetail();
      break;
    }
    default: break;
  }
}

// init() is safe to call any number of times: global listeners attach once, and each element
// initialises once (data-hk-ready). Markup added later (SPA routes, React renders) is picked up
// by a MutationObserver, so frameworks need no extra calls.
function scan() {
  initShell();
  initChatLog();
  initComposers();
  initTabs();
  initMenus();
  initPalettes();
  syncModKeys();
  syncPickers();
}

let started = false;
let scanQueued = false;
function init() {
  scan();
  if (started) return;
  started = true;
  initDialogs();
  initTooltips();
  theme.set(store.get(KEY.theme));
  // Re-sync the theme toggle when the OS switches while the user follows it.
  mq("(prefers-color-scheme: dark)").addEventListener("change", () => theme.set(store.get(KEY.theme)));
  document.addEventListener("click", onClick);
  document.addEventListener("change", onPickerChange);
  document.addEventListener("keydown", onEscape);
  document.addEventListener("keydown", onShortcut);
  window.addEventListener("storage", onStorage);
  new MutationObserver((records) => {
    if (scanQueued || !records.some((r) => r.addedNodes.length)) return;
    scanQueued = true;
    requestAnimationFrame(() => { scanQueued = false; scan(); });
  }).observe(document.body, { childList: true, subtree: true });
}

window.HK = {
  version: __HK_VERSION__, // replaced by the build
  init,
  // preferences
  theme, accent, textSize, density,
  // shell
  openDrawer, closeDrawer, setChatOpen, expandSheet, collapseSheet, openDetail, closeDetail, scrollChatToEnd,
  // components
  initTabs, initMenus, openDialog, openPalette, shortcuts, toast, announce, copy: copyText,
};

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
else init();
