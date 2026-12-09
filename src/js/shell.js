// App shell: sidebar (collapse on wide, modal drawer below 1200px), chat pane and the compact
// chat sheet, the detail pane and its resize handle, keyboard-aware viewport height.
import { WIDE, COMPACT, KEY, FOCUSABLE, store, mq, $$, root, mode } from "./util.js";
import { state } from "./state.js";
import { scrollChatToEnd } from "./chat.js";

let lastInvoker = null;
let inertedByDrawer = [];
let savedOverflow = null;
let lastMode = null;
let globalListeners = false;

function setLabel(btn, open) {
  const label = open ? btn.dataset.hkLabelOpen : btn.dataset.hkLabelClosed;
  if (label) btn.setAttribute("aria-label", label);
}

/** Reflect the shell state on every toggle button (aria-expanded and open/closed labels). */
export function syncButtons() {
  const { shell } = state;
  if (!shell) return;
  const open = {
    "nav-toggle": mode() === "wide" ? shell.dataset.sidebar !== "collapsed" : shell.dataset.drawer === "open",
    "chat-toggle": shell.dataset.chat !== "closed",
    "sheet-toggle": shell.dataset.sheet === "expanded",
  };
  for (const [action, isOpen] of Object.entries(open)) {
    $$(`[data-hk-action="${action}"]`).forEach((b) => { b.setAttribute("aria-expanded", String(isOpen)); setLabel(b, isOpen); });
  }
}

/* ---------- Drawer ---------- */

// Only undo what the drawer itself changed; leave inert set by the host app alone.
function setInertOutsideSidebar(on) {
  const { shell, sidebar, scrim } = state;
  if (on) {
    inertedByDrawer = [...shell.children].filter((el) => el !== sidebar && el !== scrim && !el.hasAttribute("inert"));
    inertedByDrawer.forEach((el) => el.setAttribute("inert", ""));
  } else {
    inertedByDrawer.forEach((el) => el.removeAttribute("inert"));
    inertedByDrawer = [];
  }
}

export function openDrawer(invoker) {
  const { shell, sidebar } = state;
  if (!sidebar || mode() === "wide") return;
  lastInvoker = invoker || document.activeElement;
  shell.dataset.drawer = "open";
  sidebar.setAttribute("role", "dialog");
  sidebar.setAttribute("aria-modal", "true");
  if (!sidebar.hasAttribute("aria-label")) sidebar.setAttribute("aria-label", sidebar.dataset.hkDrawerLabel || "메뉴");
  setInertOutsideSidebar(true);
  savedOverflow = root.style.overflow;
  root.style.overflow = "hidden";
  const target = sidebar.querySelector('[aria-current="page"]') || sidebar.querySelector(FOCUSABLE);
  requestAnimationFrame(() => target?.focus());
  syncButtons();
}

export function closeDrawer({ restoreFocus = true } = {}) {
  const { shell, sidebar } = state;
  if (!shell || shell.dataset.drawer !== "open") return;
  delete shell.dataset.drawer;
  sidebar.removeAttribute("role");
  sidebar.removeAttribute("aria-modal");
  setInertOutsideSidebar(false);
  root.style.overflow = savedOverflow ?? "";
  savedOverflow = null;
  if (restoreFocus && lastInvoker && document.contains(lastInvoker)) lastInvoker.focus();
  syncButtons();
}

/** Wide: collapse or restore the sidebar (saved). Below 1200px: open or close the drawer. */
export function toggleNav(invoker) {
  const { shell } = state;
  if (mode() === "wide") {
    const collapsed = shell.dataset.sidebar === "collapsed";
    if (collapsed) delete shell.dataset.sidebar;
    else shell.dataset.sidebar = "collapsed";
    store.set(KEY.sidebar, collapsed ? null : "collapsed");
    syncButtons();
  } else if (shell.dataset.drawer === "open") {
    closeDrawer();
  } else {
    openDrawer(invoker);
  }
}

/* ---------- Chat pane and compact sheet ---------- */

export function setChatOpen(open) {
  const { shell } = state;
  if (!shell) return;
  if (mode() === "compact") { open ? expandSheet() : collapseSheet(); return; }
  if (open) delete shell.dataset.chat;
  else shell.dataset.chat = "closed";
  store.set(KEY.chat, open ? null : "closed");
  syncButtons();
  if (open) shell.querySelector("[data-hk-composer-input]")?.focus();
}

function setSheetModal(on) {
  const chat = state.shell.querySelector(".hk-chat");
  const main = state.shell.querySelector(".hk-main");
  if (on) { chat?.setAttribute("role", "dialog"); chat?.setAttribute("aria-modal", "true"); main?.setAttribute("inert", ""); }
  else { chat?.removeAttribute("role"); chat?.removeAttribute("aria-modal"); main?.removeAttribute("inert"); }
}

export function expandSheet() {
  const { shell } = state;
  if (!shell || mode() !== "compact" || shell.dataset.sheet === "expanded") return;
  shell.dataset.sheet = "expanded";
  setSheetModal(true);
  syncButtons();
  scrollChatToEnd();
  requestAnimationFrame(() => scrollChatToEnd());
}

export function collapseSheet() {
  const { shell } = state;
  if (!shell) return;
  if (shell.dataset.sheet === "expanded") setSheetModal(false);
  delete shell.dataset.sheet;
  syncButtons();
}

/** Compact sheet gestures: tap or drag the header, focus the composer, tap the scrim. */
function initSheet() {
  const { shell, scrim } = state;
  const chat = shell.querySelector(".hk-chat");
  const header = chat?.querySelector(".hk-chat__header");
  if (!chat || !header) return;
  const onControl = (e) => e.target.closest("button, a, input");
  let startY = null;
  let moved = 0;
  let suppressClick = false;
  const reset = () => { startY = null; delete chat.dataset.dragging; chat.style.transform = ""; };

  header.addEventListener("pointerdown", (e) => {
    if (mode() !== "compact" || onControl(e)) return;
    startY = e.clientY;
    moved = 0;
    header.setPointerCapture?.(e.pointerId);
    chat.dataset.dragging = "";
  });
  header.addEventListener("pointermove", (e) => {
    if (startY === null) return;
    moved = e.clientY - startY;
    // Follow the finger a little so the drag feels connected, without resizing the layout.
    const offset = shell.dataset.sheet === "expanded" ? Math.max(0, moved) : Math.min(0, moved);
    chat.style.transform = `translateY(${Math.round(offset * 0.5)}px)`;
  });
  // Drags are handled on pointerup, taps on click. Toggling on pointerup would let the browser's
  // follow-up click land on whatever moved under the finger (e.g. a suggestion chip).
  header.addEventListener("pointerup", () => {
    if (startY === null) return;
    reset();
    if (Math.abs(moved) < 8) return;
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 400);
    const expanded = shell.dataset.sheet === "expanded";
    if (!expanded && moved < -40) expandSheet();
    else if (expanded && moved > 40) collapseSheet();
  });
  header.addEventListener("pointercancel", () => { moved = 0; reset(); });
  header.addEventListener("click", (e) => {
    if (mode() !== "compact" || suppressClick || onControl(e)) return;
    shell.dataset.sheet === "expanded" ? collapseSheet() : expandSheet();
  });
  chat.addEventListener("focusin", (e) => {
    if (mode() === "compact" && e.target.matches("[data-hk-composer-input]")) expandSheet();
  });
  // Handled on click so the tap cannot fall through to the page header once the scrim disappears.
  scrim?.addEventListener("click", () => { if (shell.dataset.sheet === "expanded") collapseSheet(); });

  // Editing a field in the page hides the docked chat (CSS) so the keyboard leaves room.
  const FIELD = "input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]), textarea, select, [contenteditable]";
  const main = shell.querySelector(".hk-main");
  main?.addEventListener("focusin", (e) => { if (e.target.matches(FIELD)) shell.dataset.mainFocus = ""; });
  main?.addEventListener("focusout", (e) => {
    if (!e.relatedTarget?.matches?.(FIELD) || !main.contains(e.relatedTarget)) delete shell.dataset.mainFocus;
  });
}

/* ---------- Detail pane (data-hk-right="detail") ---------- */
// The app decides what the detail shows; hk.js only sets the layout state and wires the resize handle.

export function openDetail({ full = false } = {}) {
  if (state.shell) state.shell.dataset.detail = full ? "full" : "open";
}
export function closeDetail() {
  if (state.shell) delete state.shell.dataset.detail;
}

function initDetail() {
  const { shell, sidebar } = state;
  const saved = Number(store.get(KEY.listWidth));
  if (saved > 0) shell.style.setProperty("--hk-list-width", `${saved}px`);
  const handle = shell.querySelector(".hk-detail__resize");
  if (!handle) return;
  const main = shell.querySelector(".hk-main");
  const MIN_LIST = 280;
  const sidebarWidth = () => (mode() === "wide" && sidebar && getComputedStyle(sidebar).display !== "none" ? sidebar.offsetWidth : 0);
  const minDetail = () => parseFloat(getComputedStyle(shell).getPropertyValue("--hk-shell-detail-min")) * 16 || 360;
  const setWidth = (w, save = true) => {
    const v = Math.round(Math.min(Math.max(w, MIN_LIST), shell.clientWidth - sidebarWidth() - minDetail()));
    shell.style.setProperty("--hk-list-width", `${v}px`);
    handle.setAttribute("aria-valuenow", String(v));
    if (save) store.set(KEY.listWidth, String(v));
  };

  handle.setAttribute("role", "separator");
  handle.setAttribute("aria-orientation", "vertical");
  handle.setAttribute("aria-valuemin", String(MIN_LIST));
  if (!handle.hasAttribute("aria-label")) handle.setAttribute("aria-label", "목록 너비 조절");
  handle.tabIndex = 0;

  let startX = 0;
  let startW = 0;
  const dragging = () => "dragging" in handle.dataset;
  handle.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    startW = main.offsetWidth;
    handle.setPointerCapture(e.pointerId);
    handle.dataset.dragging = "";
    root.dataset.hkResizing = "";
  });
  handle.addEventListener("pointermove", (e) => {
    if (!dragging()) return;
    const dir = getComputedStyle(shell).direction === "rtl" ? -1 : 1;
    setWidth(startW + (e.clientX - startX) * dir, false);
  });
  const stop = () => {
    if (!dragging()) return;
    delete handle.dataset.dragging;
    delete root.dataset.hkResizing;
    setWidth(main.offsetWidth);
  };
  handle.addEventListener("pointerup", stop);
  handle.addEventListener("pointercancel", stop);
  handle.addEventListener("dblclick", () => { shell.style.removeProperty("--hk-list-width"); store.set(KEY.listWidth, null); });
  handle.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 64 : 16;
    const delta = { ArrowLeft: -step, ArrowRight: step }[e.key];
    const target = delta ? main.offsetWidth + delta : e.key === "Home" ? MIN_LIST : e.key === "End" ? Infinity : null;
    if (target === null) return;
    e.preventDefault();
    setWidth(target);
  });
}

/* ---------- Mode changes and viewport ---------- */

function onModeChange() {
  const { shell, sidebar } = state;
  if (!shell) return;
  const m = mode();
  // Focus inside the sidebar would be lost when it turns into a hidden drawer: move it to the toggle.
  if (lastMode === "wide" && m !== "wide" && sidebar?.contains(document.activeElement) && shell.dataset.drawer !== "open") {
    shell.querySelector('.hk-main [data-hk-action="nav-toggle"]')?.focus();
  }
  lastMode = m;
  if (m === "wide") closeDrawer({ restoreFocus: false });
  if (m !== "compact") collapseSheet();
  syncButtons();
  updateViewport();
}

// Keyboard-aware height on phones when interactive-widget=resizes-content is unsupported (iOS Safari).
let viewportFrame = 0;
let fullProbe = null;
/** The height the shell fills without a keyboard (--hk-viewport-full: 100lvh in an iOS home-screen app). */
function fullHeight() {
  if (!fullProbe || !fullProbe.isConnected) {
    fullProbe = document.createElement("div");
    fullProbe.setAttribute("aria-hidden", "true");
    fullProbe.style.cssText = "position:fixed;top:0;left:0;width:0;height:var(--hk-viewport-full,100dvh);visibility:hidden;pointer-events:none";
    document.body.append(fullProbe);
  }
  return Math.max(window.innerHeight, fullProbe.offsetHeight);
}
function updateViewport() {
  if (!state.shell || !window.visualViewport) return;
  cancelAnimationFrame(viewportFrame);
  viewportFrame = requestAnimationFrame(() => {
    const vv = window.visualViewport;
    // Measured against the full height, not innerHeight: in an iOS home-screen app the shell is sized
    // with 100lvh, which does not shrink for the keyboard, while innerHeight may.
    const keyboard = mode() === "compact" && fullHeight() - vv.height > 80;
    const style = state.shell.style;
    if (keyboard) {
      // iOS Safari keeps the layout viewport and pans the visible area up; size the shell to the
      // visible area and move it with the pan so the header and the composer both stay on screen.
      style.setProperty("--hk-viewport-height", `${Math.round(vv.height)}px`);
      style.transform = vv.offsetTop ? `translateY(${Math.round(vv.offsetTop)}px)` : "";
    } else {
      style.removeProperty("--hk-viewport-height");
      style.transform = "";
    }
  });
}

/** Find the shell and wire it once. Safe to call again; picks up a shell rendered later. */
export function initShell() {
  if (state.shell && !document.contains(state.shell)) state.shell = null;
  const shell = document.querySelector("[data-hk-shell]");
  if (!shell || shell.dataset.hkReady) return;
  shell.dataset.hkReady = "1";
  state.shell = shell;
  state.sidebar = shell.querySelector(".hk-sidebar");
  state.scrim = shell.querySelector(".hk-scrim");
  const { sidebar, scrim } = state;
  if (store.get(KEY.sidebar) === "collapsed") shell.dataset.sidebar = "collapsed";
  if (store.get(KEY.chat) === "closed") shell.dataset.chat = "closed";

  scrim?.addEventListener("click", () => closeDrawer());
  sidebar?.addEventListener("click", (e) => {
    if (mode() !== "wide" && e.target.closest("a[href]")) closeDrawer({ restoreFocus: false });
  });
  sidebar?.addEventListener("keydown", (e) => {
    // Keep Tab inside the open drawer.
    if (shell.dataset.drawer !== "open" || e.key !== "Tab") return;
    const items = $$(FOCUSABLE, sidebar).filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  lastMode = mode();
  initSheet();
  initDetail();
  if (!globalListeners) {
    globalListeners = true;
    mq(WIDE).addEventListener("change", onModeChange);
    mq(COMPACT).addEventListener("change", onModeChange);
    window.visualViewport?.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("scroll", updateViewport);
  }
  syncButtons();
}
