/*! hkaiservice v0.3.1 | MIT */
/* hkaiservice behavior. Vanilla JS, no dependencies. Load with <script src="hk.js" defer>.
   Everything is opt-in through data attributes; see docs/shell.md and docs/components/*.md. */
(() => {
  "use strict";

  const WIDE = "(min-width: 1200px)";
  const COMPACT = "(max-width: 899.98px)";
  const KEY = { sidebar: "hk:sidebar", chat: "hk:chat", theme: "hk:theme", accent: "hk:accent" };
  const ACCENT_NAME = /^[a-z][a-z0-9-]*$/;
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), summary';

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private mode */ } },
  };
  const mq = (q) => window.matchMedia(q);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const mode = () => (mq(WIDE).matches ? "wide" : mq(COMPACT).matches ? "compact" : "medium");

  // Apply the saved theme as early as possible to avoid a flash.
  const savedTheme = store.get(KEY.theme);
  if (savedTheme === "light" || savedTheme === "dark") document.documentElement.dataset.theme = savedTheme;
  // A saved user choice wins over the accent set in the HTML; the HTML value is the product default.
  const htmlAccent = document.documentElement.dataset.accent || "blue";
  const savedAccent = store.get(KEY.accent);
  if (savedAccent && ACCENT_NAME.test(savedAccent)) document.documentElement.dataset.accent = savedAccent;

  /* ---------------- Live announcements ---------------- */
  let liveRegion;
  function announce(text) {
    if (!liveRegion) {
      liveRegion = document.createElement("div");
      liveRegion.className = "hk-visually-hidden";
      liveRegion.setAttribute("role", "status");
      liveRegion.setAttribute("aria-live", "polite");
      document.body.append(liveRegion);
    }
    liveRegion.textContent = "";
    setTimeout(() => { liveRegion.textContent = text; }, 50);
  }

  /* ---------------- Shell ---------------- */
  let shell, sidebar, scrim, lastInvoker, inertedByDrawer = [], savedOverflow = null;

  function setLabel(btn, open) {
    const label = open ? btn.dataset.hkLabelOpen : btn.dataset.hkLabelClosed;
    if (label) btn.setAttribute("aria-label", label);
  }

  function syncButtons() {
    if (!shell) return;
    const m = mode();
    const navOpen = m === "wide" ? shell.dataset.sidebar !== "collapsed" : shell.dataset.drawer === "open";
    $$('[data-hk-action="nav-toggle"]').forEach((b) => { b.setAttribute("aria-expanded", String(navOpen)); setLabel(b, navOpen); });
    const chatOpen = shell.dataset.chat !== "closed";
    $$('[data-hk-action="chat-toggle"]').forEach((b) => { b.setAttribute("aria-expanded", String(chatOpen)); setLabel(b, chatOpen); });
    const sheetOpen = shell.dataset.sheet === "expanded";
    $$('[data-hk-action="sheet-toggle"]').forEach((b) => { b.setAttribute("aria-expanded", String(sheetOpen)); setLabel(b, sheetOpen); });
  }

  // Only undo what the drawer itself changed; leave inert set by the host app alone.
  function setInertOutsideSidebar(on) {
    if (on) {
      inertedByDrawer = [...shell.children].filter((el) => el !== sidebar && el !== scrim && !el.hasAttribute("inert"));
      inertedByDrawer.forEach((el) => el.setAttribute("inert", ""));
    } else {
      inertedByDrawer.forEach((el) => el.removeAttribute("inert"));
      inertedByDrawer = [];
    }
  }

  function openDrawer(invoker) {
    if (!sidebar || mode() === "wide") return;
    lastInvoker = invoker || document.activeElement;
    shell.dataset.drawer = "open";
    sidebar.setAttribute("role", "dialog");
    sidebar.setAttribute("aria-modal", "true");
    if (!sidebar.hasAttribute("aria-label")) sidebar.setAttribute("aria-label", sidebar.dataset.hkDrawerLabel || "메뉴");
    setInertOutsideSidebar(true);
    savedOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const target = sidebar.querySelector('[aria-current="page"]') || sidebar.querySelector(FOCUSABLE);
    requestAnimationFrame(() => target?.focus());
    syncButtons();
  }

  function closeDrawer({ restoreFocus = true } = {}) {
    if (!shell || shell.dataset.drawer !== "open") return;
    delete shell.dataset.drawer;
    sidebar.removeAttribute("role");
    sidebar.removeAttribute("aria-modal");
    setInertOutsideSidebar(false);
    document.documentElement.style.overflow = savedOverflow ?? "";
    savedOverflow = null;
    if (restoreFocus && lastInvoker && document.contains(lastInvoker)) lastInvoker.focus();
    syncButtons();
  }

  function toggleNav(invoker) {
    if (mode() === "wide") {
      const collapsed = shell.dataset.sidebar === "collapsed";
      if (collapsed) delete shell.dataset.sidebar; else shell.dataset.sidebar = "collapsed";
      store.set(KEY.sidebar, collapsed ? null : "collapsed");
      syncButtons();
    } else if (shell.dataset.drawer === "open") {
      closeDrawer();
    } else {
      openDrawer(invoker);
    }
  }

  function setChatOpen(open) {
    if (!shell) return;
    if (mode() === "compact") { open ? expandSheet() : collapseSheet(); return; }
    if (open) delete shell.dataset.chat; else shell.dataset.chat = "closed";
    store.set(KEY.chat, open ? null : "closed");
    syncButtons();
    if (open) shell.querySelector("[data-hk-composer-input]")?.focus();
  }

  function setSheetModal(on) {
    const chat = shell.querySelector(".hk-chat"), main = shell.querySelector(".hk-main");
    if (on) { chat?.setAttribute("role", "dialog"); chat?.setAttribute("aria-modal", "true"); main?.setAttribute("inert", ""); }
    else { chat?.removeAttribute("role"); chat?.removeAttribute("aria-modal"); main?.removeAttribute("inert"); }
  }
  function expandSheet() {
    if (!shell || mode() !== "compact") return;
    if (shell.dataset.sheet === "expanded") return;
    shell.dataset.sheet = "expanded";
    setSheetModal(true);
    syncButtons();
    scrollChatToEnd();
    requestAnimationFrame(() => scrollChatToEnd());
  }
  function collapseSheet() {
    if (!shell) return;
    if (shell.dataset.sheet === "expanded") setSheetModal(false);
    delete shell.dataset.sheet;
    syncButtons();
  }

  // Focus inside the sidebar would be lost when it turns into a hidden drawer: move it to the toggle.
  let lastMode = null;
  /* Compact chat sheet gestures: tap or drag the header, focus the composer, tap outside. */
  function initSheet() {
    const chat = shell?.querySelector(".hk-chat");
    const header = chat?.querySelector(".hk-chat__header");
    if (!chat || !header) return;
    let startY = null, moved = 0;
    header.addEventListener("pointerdown", (e) => {
      if (mode() !== "compact" || e.target.closest("button, a, input")) return;
      startY = e.clientY; moved = 0;
      header.setPointerCapture?.(e.pointerId);
      chat.dataset.dragging = "";
    });
    header.addEventListener("pointermove", (e) => {
      if (startY === null) return;
      moved = e.clientY - startY;
      const expanded = shell.dataset.sheet === "expanded";
      // Follow the finger a little so the drag feels connected, without resizing the layout.
      const offset = expanded ? Math.max(0, moved) : Math.min(0, moved);
      chat.style.transform = `translateY(${Math.round(offset * 0.5)}px)`;
    });
    // Drags are handled on pointerup; taps on "click". Toggling on pointerup would let the browser's
    // follow-up click land on whatever moved under the finger (e.g. a suggestion chip).
    let suppressClick = false;
    const end = () => {
      if (startY === null) return;
      startY = null;
      delete chat.dataset.dragging;
      chat.style.transform = "";
      if (Math.abs(moved) < 8) return; // a tap: handled by the click listener
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 400);
      const expanded = shell.dataset.sheet === "expanded";
      if (!expanded && moved < -40) expandSheet();
      else if (expanded && moved > 40) collapseSheet();
    };
    header.addEventListener("click", (e) => {
      if (mode() !== "compact" || suppressClick || e.target.closest("button, a, input")) return;
      shell.dataset.sheet === "expanded" ? collapseSheet() : expandSheet();
    });
    header.addEventListener("pointerup", end);
    header.addEventListener("pointercancel", () => { moved = 0; startY = null; delete chat.dataset.dragging; chat.style.transform = ""; });
    chat.addEventListener("focusin", (e) => {
      if (mode() === "compact" && e.target.matches("[data-hk-composer-input]")) expandSheet();
    });
    // Tapping the scrim above an expanded sheet collapses it. Handled on click so the tap
    // cannot fall through to the page header once the scrim disappears.
    scrim?.addEventListener("click", () => { if (shell.dataset.sheet === "expanded") collapseSheet(); });
    // Editing a field in the page hides the docked chat (CSS) so the keyboard leaves room.
    const FIELD = "input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]), textarea, select, [contenteditable]";
    const main = shell.querySelector(".hk-main");
    main?.addEventListener("focusin", (e) => { if (e.target.matches(FIELD)) shell.dataset.mainFocus = ""; });
    main?.addEventListener("focusout", (e) => { if (!e.relatedTarget?.matches?.(FIELD) || !main.contains(e.relatedTarget)) delete shell.dataset.mainFocus; });
  }

  function onModeChange() {
    if (!shell) return;
    const m = mode();
    if (lastMode === "wide" && m !== "wide" && sidebar?.contains(document.activeElement) && shell.dataset.drawer !== "open") {
      shell.querySelector('.hk-main [data-hk-action="nav-toggle"]')?.focus();
    }
    lastMode = m;
    if (m === "wide") closeDrawer({ restoreFocus: false });
    if (mode() !== "compact") collapseSheet();
    syncButtons();
    updateViewport();
  }

  /* Keyboard-aware height on mobile when interactive-widget=resizes-content is unsupported (iOS Safari). */
  let vvFrame = 0;
  function updateViewport() {
    if (!shell || !window.visualViewport) return;
    cancelAnimationFrame(vvFrame);
    vvFrame = requestAnimationFrame(() => {
      const vv = window.visualViewport;
      const keyboard = mode() === "compact" && window.innerHeight - vv.height > 80;
      if (keyboard) shell.style.setProperty("--hk-viewport-height", `${Math.round(vv.height)}px`);
      else shell.style.removeProperty("--hk-viewport-height");
    });
  }

  function initShell() {
    shell = document.querySelector("[data-hk-shell]");
    if (!shell) return;
    sidebar = shell.querySelector(".hk-sidebar");
    scrim = shell.querySelector(".hk-scrim");
    if (store.get(KEY.sidebar) === "collapsed") shell.dataset.sidebar = "collapsed";
    if (store.get(KEY.chat) === "closed") shell.dataset.chat = "closed";

    scrim?.addEventListener("click", () => closeDrawer());
    sidebar?.addEventListener("click", (e) => {
      if (mode() !== "wide" && e.target.closest("a[href]")) closeDrawer({ restoreFocus: false });
    });
    sidebar?.addEventListener("keydown", (e) => {
      if (shell.dataset.drawer !== "open" || e.key !== "Tab") return;
      const items = $$(FOCUSABLE, sidebar).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    lastMode = mode();
    initSheet();
    mq(WIDE).addEventListener("change", onModeChange);
    mq(COMPACT).addEventListener("change", onModeChange);
    window.visualViewport?.addEventListener("resize", updateViewport);
    syncButtons();
  }

  /* ---------------- Chat log: follow output unless the reader scrolled up ---------------- */
  const NEAR_BOTTOM = 48;
  let log, jumpBtn, following = true;

  function scrollChatToEnd(smooth = false) {
    if (!log) return;
    log.scrollTo({ top: log.scrollHeight, behavior: smooth && !mq("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
    following = true;
    if (jumpBtn) jumpBtn.hidden = true;
  }

  function initChatLog() {
    log = document.querySelector("[data-hk-chat-log]");
    if (!log) return;
    jumpBtn = document.querySelector('[data-hk-action="chat-jump"]');
    log.addEventListener("scroll", () => {
      following = log.scrollHeight - log.scrollTop - log.clientHeight < NEAR_BOTTOM;
      if (following && jumpBtn) jumpBtn.hidden = true;
    }, { passive: true });
    new MutationObserver(() => {
      if (following) log.scrollTop = log.scrollHeight;
      else if (jumpBtn) jumpBtn.hidden = false;
    }).observe(log, { childList: true, subtree: true, characterData: true });
    const footer = document.querySelector(".hk-chat__footer");
    if (footer && "ResizeObserver" in window) {
      new ResizeObserver(([entry]) => {
        log.parentElement.style.setProperty("--_composer-h", `${Math.round(entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height)}px`);
      }).observe(footer);
    }
    scrollChatToEnd();
  }

  /* ---------------- Composer: Enter sends, Shift+Enter newline, IME-safe ---------------- */
  const supportsFieldSizing = CSS.supports?.("field-sizing", "content");
  function autosize(ta) {
    if (supportsFieldSizing) return;
    ta.style.height = "auto";
    ta.style.height = `${ta.scrollHeight}px`;
  }
  function initComposers() {
    $$("[data-hk-composer-input]").forEach((ta) => {
      autosize(ta);
      ta.addEventListener("input", () => autosize(ta));
      ta.addEventListener("keydown", (e) => {
        // Korean IME: Enter that confirms a syllable must not send (isComposing / keyCode 229).
        if (e.key !== "Enter" || e.shiftKey || e.isComposing || e.keyCode === 229) return;
        e.preventDefault();
        ta.form?.requestSubmit();
      });
      ta.form?.addEventListener("reset", () => requestAnimationFrame(() => autosize(ta)));
    });
  }

  /* ---------------- Tabs (WAI-ARIA APG, automatic activation) ---------------- */
  function initTabs(root = document) {
    $$("[data-hk-tabs]", root).forEach((tabs) => {
      const list = tabs.querySelector('[role="tablist"]');
      if (!list || list.dataset.hkReady) return;
      list.dataset.hkReady = "1";
      const tabEls = $$('[role="tab"]', list);
      const select = (tab, focus) => {
        tabEls.forEach((t) => {
          const on = t === tab;
          t.setAttribute("aria-selected", String(on));
          t.tabIndex = on ? 0 : -1;
          const panel = document.getElementById(t.getAttribute("aria-controls"));
          if (panel) panel.hidden = !on;
        });
        if (focus) tab.focus();
      };
      list.addEventListener("click", (e) => { const t = e.target.closest('[role="tab"]'); if (t) select(t); });
      list.addEventListener("keydown", (e) => {
        const i = tabEls.indexOf(document.activeElement);
        if (i < 0) return;
        const rtl = getComputedStyle(list).direction === "rtl";
        const next = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
        let j = null;
        if (next) j = (i + next + tabEls.length) % tabEls.length;
        else if (e.key === "Home") j = 0;
        else if (e.key === "End") j = tabEls.length - 1;
        if (j === null) return;
        e.preventDefault();
        select(tabEls[j], true);
      });
      select(tabEls.find((t) => t.getAttribute("aria-selected") === "true") || tabEls[0]);
    });
  }

  /* ---------------- Dialogs (native <dialog>) ---------------- */
  // Focus the dialog itself (no ring on a button the user did not choose) unless a field asks for autofocus.
  function openDialog(d) {
    if (!d || d.open) return;
    d.showModal();
    if (!d.querySelector("[autofocus]")) { d.tabIndex = -1; d.focus(); }
  }
  function initDialogs() {
    // Delegated so dialogs added after load also close on backdrop click.
    document.addEventListener("click", (e) => {
      if (e.target instanceof HTMLDialogElement && e.target.matches(".hk-dialog") && e.target.open) e.target.close("cancel");
    });
  }

  /* ---------------- Menus (native popover, positioned under the invoker) ---------------- */
  function initMenus(root = document) {
    $$(".hk-menu[popover]", root).forEach((menu) => {
      if (menu.dataset.hkReady) return;
      menu.dataset.hkReady = "1";
      menu.addEventListener("toggle", (e) => {
        const invoker = $$("[popovertarget]").find((b) => b.getAttribute("popovertarget") === menu.id);
        invoker?.setAttribute("aria-expanded", String(e.newState === "open"));
        if (e.newState !== "open" || !invoker) return;
        const r = invoker.getBoundingClientRect();
        const w = menu.offsetWidth, h = menu.offsetHeight, gap = 8;
        const left = Math.max(8, Math.min(r.right - w, window.innerWidth - w - 8));
        const below = r.bottom + gap + h <= window.innerHeight - 8;
        Object.assign(menu.style, { position: "fixed", inset: "auto", margin: "0", left: `${left}px`, top: `${below ? r.bottom + gap : Math.max(8, r.top - gap - h)}px` });
        menu.querySelector(".hk-menu__item")?.focus();
      });
      menu.addEventListener("keydown", (e) => {
        const items = $$(".hk-menu__item:not(:disabled)", menu);
        const i = items.indexOf(document.activeElement);
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); items[(i + d + items.length) % items.length]?.focus(); }
        else if (e.key === "Home") { e.preventDefault(); items[0]?.focus(); }
        else if (e.key === "End") { e.preventDefault(); items[items.length - 1]?.focus(); }
      });
      menu.addEventListener("click", (e) => { if (e.target.closest(".hk-menu__item")) menu.hidePopover(); });
    });
  }

  /* ---------------- Tooltips: visual duplicate of aria-label, never the only label ---------------- */
  let tip, tipTimer;
  function showTip(el) {
    const text = el.dataset.hkTooltip || el.getAttribute("aria-label");
    if (!text) return;
    tip ??= Object.assign(document.createElement("span"), { className: "hk-tooltip" });
    tip.setAttribute("aria-hidden", "true");
    tip.textContent = text;
    document.body.append(tip);
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth, h = tip.offsetHeight;
    const top = r.bottom + 6 + h > window.innerHeight ? r.top - 6 - h : r.bottom + 6;
    tip.style.left = `${Math.max(4, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 4))}px`;
    tip.style.top = `${top}px`;
  }
  function hideTip() { clearTimeout(tipTimer); tip?.remove(); }
  function initTooltips() {
    if (!mq("(hover: hover)").matches) return;
    document.addEventListener("pointerover", (e) => {
      const el = e.target.closest("[data-hk-tooltip]");
      if (!el) return;
      clearTimeout(tipTimer);
      tipTimer = setTimeout(() => showTip(el), 400);
    });
    document.addEventListener("pointerout", (e) => { if (e.target.closest("[data-hk-tooltip]")) hideTip(); });
    document.addEventListener("focusin", (e) => { const el = e.target.closest?.("[data-hk-tooltip]"); if (el && el.matches(":focus-visible")) showTip(el); });
    document.addEventListener("focusout", hideTip);
    window.addEventListener("scroll", hideTip, true);
  }

  /* ---------------- Toast ---------------- */
  let toastRegion;
  function toast(message, { duration = 5000, closeLabel = "닫기" } = {}) {
    if (!toastRegion) {
      toastRegion = document.createElement("div");
      toastRegion.className = "hk-toast-region";
      toastRegion.setAttribute("role", "status");
      toastRegion.setAttribute("aria-live", "polite");
      document.body.append(toastRegion);
    }
    const el = document.createElement("div");
    el.className = "hk-toast";
    const text = document.createElement("span");
    text.textContent = message;
    const close = document.createElement("button");
    close.type = "button";
    close.className = "hk-btn hk-btn--icon hk-btn--sm";
    close.setAttribute("aria-label", closeLabel);
    close.innerHTML = '<svg class="hk-icon hk-icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
    el.append(text, close);
    toastRegion.append(el);
    let timer;
    const remove = () => { clearTimeout(timer); el.remove(); };
    const arm = () => { timer = setTimeout(remove, duration); };
    close.addEventListener("click", remove);
    el.addEventListener("pointerenter", () => clearTimeout(timer));
    el.addEventListener("pointerleave", arm);
    el.addEventListener("focusin", () => clearTimeout(timer));
    el.addEventListener("focusout", arm);
    arm();
    return remove;
  }

  /* ---------------- Theme ---------------- */
  const theme = {
    get() {
      const t = document.documentElement.dataset.theme;
      if (t === "light" || t === "dark") return t;
      return mq("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    },
    set(t) {
      if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
      else delete document.documentElement.dataset.theme;
      store.set(KEY.theme, t === "light" || t === "dark" ? t : null);
      $$('[data-hk-action="theme-toggle"]').forEach((b) => b.setAttribute("aria-pressed", String(theme.get() === "dark")));
      syncPickers();
    },
  };

  /* ---------------- Accent theme ---------------- */
  const accent = {
    get() { return document.documentElement.dataset.accent || "blue"; },
    // set(name) saves the user's choice; set(null) returns to the product default from the HTML.
    set(name) {
      const value = name && ACCENT_NAME.test(name) ? name : htmlAccent;
      if (value === "blue") delete document.documentElement.dataset.accent;
      else document.documentElement.dataset.accent = value;
      store.set(KEY.accent, name && value !== htmlAccent ? value : null);
      syncPickers();
    },
  };

  /* Pickers: <input type="radio" data-hk-accent value="green"> and <input type="radio" data-hk-mode value="system|light|dark"> */
  function syncPickers() {
    $$("input[data-hk-accent]").forEach((i) => { i.checked = i.value === accent.get(); });
    const m = document.documentElement.dataset.theme || "system";
    $$("input[data-hk-mode]").forEach((i) => { i.checked = i.value === m; });
  }
  function onChange(e) {
    const i = e.target;
    if (i.matches?.("input[data-hk-accent]") && i.checked) accent.set(i.value);
    else if (i.matches?.("input[data-hk-mode]") && i.checked) theme.set(i.value === "system" ? null : i.value);
  }

  /* ---------------- Global delegation ---------------- */
  function onClick(e) {
    const el = e.target.closest("[data-hk-action], [data-hk-dialog-open]");
    if (!el) return;
    if (el.dataset.hkDialogOpen) { openDialog(document.getElementById(el.dataset.hkDialogOpen)); return; }
    switch (el.dataset.hkAction) {
      case "nav-toggle": toggleNav(el); break;
      case "nav-close": closeDrawer(); break;
      case "chat-toggle": setChatOpen(shell?.dataset.chat === "closed"); break;
      case "sheet-toggle": shell?.dataset.sheet === "expanded" ? collapseSheet() : expandSheet(); break;
      case "chat-jump": scrollChatToEnd(true); break;
      case "theme-toggle": theme.set(theme.get() === "dark" ? "light" : "dark"); break;
      default: break;
    }
  }

  function onKeydown(e) {
    if (e.key !== "Escape" || e.defaultPrevented || !shell) return;
    // A modal dialog or open popover handles its own Escape; don't also close the drawer beneath it.
    let overlayOpen = false;
    try { overlayOpen = !!document.querySelector("dialog:modal, :popover-open"); } catch { overlayOpen = !!document.querySelector("dialog[open]"); }
    if (overlayOpen) return;
    if (shell.dataset.drawer === "open") { e.preventDefault(); closeDrawer(); return; }
    if (shell.dataset.sheet === "expanded" && shell.querySelector(".hk-chat")?.contains(document.activeElement)) {
      e.preventDefault();
      collapseSheet();
    }
  }

  let started = false;
  function init() {
    if (started) return;
    started = true;
    initShell();
    initChatLog();
    initComposers();
    initTabs();
    initDialogs();
    initMenus();
    initTooltips();
    theme.set(store.get(KEY.theme));
    mq("(prefers-color-scheme: dark)").addEventListener("change", () => theme.set(store.get(KEY.theme)));
    document.addEventListener("click", onClick);
    document.addEventListener("change", onChange);
    document.addEventListener("keydown", onKeydown);
  }

  window.HK = { version: "0.3.1", accent, init, initTabs, initMenus, openDialog, announce, toast, theme, openDrawer, closeDrawer, setChatOpen, expandSheet, collapseSheet, scrollChatToEnd };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
