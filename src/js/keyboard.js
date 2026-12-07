// Keyboard: app shortcuts with an automatic "?" help dialog, and the shell's Escape order.
import { $$, isTyping, overlayOpen } from "./util.js";
import { state } from "./state.js";
import { openDialog } from "./dialogs.js";
import { closeDrawer, collapseSheet } from "./shell.js";

const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const list = [];

function keysOf(def) {
  return [
    def.mod ? (isMac ? "⌘" : "Ctrl") : "",
    def.alt ? (isMac ? "⌥" : "Alt") : "",
    def.shift ? "Shift" : "",
    def.key.length === 1 ? def.key.toUpperCase() : def.key,
  ].filter(Boolean);
}

function helpDialog() {
  let d = document.getElementById("hk-shortcuts");
  if (d) return d;
  d = document.createElement("dialog");
  d.id = "hk-shortcuts";
  d.className = "hk-dialog";
  d.setAttribute("aria-labelledby", "hk-shortcuts-title");
  d.innerHTML = '<form method="dialog"><div class="hk-dialog__header"><h2 class="hk-dialog__title" id="hk-shortcuts-title">단축키</h2></div>'
    + '<div class="hk-dialog__body"><dl class="hk-shortcuts"></dl></div><div class="hk-dialog__footer"><button class="hk-btn">닫기</button></div></form>';
  document.body.append(d);
  return d;
}

export const shortcuts = {
  /** { key, mod?, alt?, shift?, global?, label?, run }. mod = Ctrl (⌘ on Mac); global = also while typing. Returns a remover. */
  add(def) {
    list.push(def);
    return () => { const i = list.indexOf(def); if (i >= 0) list.splice(i, 1); };
  },
  list: () => list.slice(),
  label: keysOf,
  /** Open the generated list of labelled shortcuts. */
  show() {
    const d = helpDialog();
    d.querySelector("dl").replaceChildren(...list.filter((s) => s.label).flatMap((s) => {
      const dt = document.createElement("dt");
      dt.append(...keysOf(s).map((k) => Object.assign(document.createElement("kbd"), { className: "hk-kbd", textContent: k })));
      return [dt, Object.assign(document.createElement("dd"), { textContent: s.label })];
    }));
    openDialog(d);
  },
};
shortcuts.add({ key: "?", label: "단축키 보기", run: () => shortcuts.show() });

export function onShortcut(e) {
  if (e.defaultPrevented || e.isComposing) return;
  // Dialogs, menus and the drawer own their keys; only modifier shortcuts (⌘K) pass through.
  const busy = overlayOpen() || state.shell?.dataset.drawer === "open";
  const labelled = list.filter((s) => s.label).length;
  for (const s of list) {
    if (e.key.toLowerCase() !== s.key.toLowerCase()) continue;
    if (!!s.mod !== (isMac ? e.metaKey : e.ctrlKey) || !!s.alt !== e.altKey) continue;
    if (s.shift !== undefined && !!s.shift !== e.shiftKey) continue;
    if (!s.mod && ((!s.global && isTyping(e.target)) || busy)) continue;
    if (s.key === "?" && labelled < 2) continue; // nothing to list yet
    e.preventDefault();
    s.run(e);
    return;
  }
}

/** Escape closes the innermost shell layer: dialogs and menus first (native), then the drawer, then the chat sheet. */
export function onEscape(e) {
  const { shell } = state;
  if (e.key !== "Escape" || e.defaultPrevented || !shell || overlayOpen()) return;
  if (shell.dataset.drawer === "open") { e.preventDefault(); closeDrawer(); return; }
  if (shell.dataset.sheet === "expanded" && shell.querySelector(".hk-chat")?.contains(document.activeElement)) {
    e.preventDefault();
    collapseSheet();
  }
}

/** <kbd data-hk-mod></kbd> shows ⌘ on Apple devices and Ctrl elsewhere. */
export function syncModKeys(root = document) {
  $$("[data-hk-mod]", root).forEach((k) => { if (!k.textContent.trim()) k.textContent = isMac ? "⌘" : "Ctrl"; });
}
