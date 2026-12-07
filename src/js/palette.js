// Command palette: <dialog class="hk-palette" data-hk-palette> with an input and a role="listbox".
// ↑↓ move, Enter activates (a click; Shift+Enter sets shiftKey). data-hk-filter on the list filters by text.
// data-hk-palette (empty or "mod+k") registers ⌘K / Ctrl K.
import { $$ } from "./util.js";
import { openDialog } from "./dialogs.js";
import { shortcuts } from "./keyboard.js";

const uid = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;

function wire(dlg) {
  const input = dlg.querySelector("input");
  const list = dlg.querySelector('[role="listbox"]');
  if (!input || !list) return;
  const empty = dlg.querySelector(".hk-palette__empty");
  list.id ||= uid("hk-lb");
  input.setAttribute("role", "combobox");
  input.setAttribute("aria-controls", list.id);
  input.setAttribute("aria-expanded", "true");
  input.setAttribute("aria-autocomplete", "list");

  const all = () => $$('[role="option"]', list);
  const visible = () => all().filter((o) => !o.hidden);
  const setActive = (o) => {
    all().forEach((x) => x.setAttribute("aria-selected", String(x === o)));
    if (!o) { input.removeAttribute("aria-activedescendant"); return; }
    o.id ||= uid(list.id);
    input.setAttribute("aria-activedescendant", o.id);
    o.scrollIntoView({ block: "nearest" });
  };
  const filter = () => {
    if (!("hkFilter" in list.dataset)) return;
    const q = input.value.trim().toLowerCase();
    all().forEach((o) => { o.hidden = !!q && !o.textContent.toLowerCase().includes(q); });
    if (empty) empty.hidden = visible().length > 0;
  };

  input.addEventListener("input", () => { filter(); setActive(visible()[0]); });
  input.addEventListener("keydown", (e) => {
    const opts = visible();
    const i = opts.findIndex((o) => o.getAttribute("aria-selected") === "true");
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step) { e.preventDefault(); setActive(opts[(i + step + opts.length) % opts.length]); }
    else if (e.key === "Enter" && !e.isComposing && i >= 0) {
      e.preventDefault();
      opts[i].dispatchEvent(new MouseEvent("click", { bubbles: true, shiftKey: e.shiftKey }));
    }
  });
  list.addEventListener("pointermove", (e) => {
    const o = e.target.closest('[role="option"]');
    if (o && o.getAttribute("aria-selected") !== "true") setActive(o);
  });
  list.addEventListener("click", (e) => {
    if (e.target.closest('[role="option"]') && !dlg.hasAttribute("data-hk-keep-open")) dlg.close();
  });
  dlg.addEventListener("close", () => { input.value = ""; filter(); });

  dlg._hkOpen = () => { openDialog(dlg); input.focus(); filter(); setActive(visible()[0]); };
  if (dlg.dataset.hkPalette === "" || dlg.dataset.hkPalette === "mod+k") {
    shortcuts.add({ key: "k", mod: true, global: true, label: dlg.getAttribute("aria-label") || "찾기", run: () => (dlg.open ? dlg.close() : dlg._hkOpen()) });
  }
}

export function initPalettes(root = document) {
  $$("[data-hk-palette]", root).forEach((dlg) => {
    if (dlg.dataset.hkReady) return;
    dlg.dataset.hkReady = "1";
    wire(dlg);
  });
}

export function openPalette(dlg = document.querySelector("[data-hk-palette]")) {
  dlg?._hkOpen?.();
}
