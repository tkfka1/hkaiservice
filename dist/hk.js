/*! hkaiservice v0.4.1 | MIT */
/* hkaiservice behavior. Vanilla JS, no dependencies. Load with <script src="hk.js" defer>.
   Everything is opt-in through data attributes; see docs/shell.md and docs/components/*.md. */
(() => {
  "use strict";

  const WIDE = "(min-width: 1200px)";
  const COMPACT = "(max-width: 899.98px)";
  const KEY = { sidebar: "hk:sidebar", chat: "hk:chat", theme: "hk:theme", accent: "hk:accent", textSize: "hk:text-size", density: "hk:density", listWidth: "hk:list-width" };
  const TEXT_SIZES = { sm: 0.9, md: 1, lg: 1.1 };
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
  const htmlDensity = document.documentElement.dataset.density || "comfortable";
  const savedDensity = store.get(KEY.density);
  if (savedDensity === "compact" || savedDensity === "comfortable") setDensityAttr(savedDensity);
  const savedText = store.get(KEY.textSize);
  if (savedText in TEXT_SIZES) document.documentElement.style.setProperty("--hk-text-scale", String(TEXT_SIZES[savedText]));
  function setDensityAttr(v) {
    if (v === "compact") document.documentElement.dataset.density = "compact";
    else delete document.documentElement.dataset.density;
  }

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

  let globalShellListeners = false;
  function initShell() {
    const found = document.querySelector("[data-hk-shell]");
    if (!found) { shell = null; return; }
    if (found.dataset.hkReady) return;
    found.dataset.hkReady = "1";
    shell = found;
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
    initDetail();
    if (!globalShellListeners) {
      globalShellListeners = true;
      mq(WIDE).addEventListener("change", onModeChange);
      mq(COMPACT).addEventListener("change", onModeChange);
      window.visualViewport?.addEventListener("resize", updateViewport);
    }
    syncButtons();
  }

  /* ---------------- Detail pane (data-hk-right="detail") ---------------- */
  // The app decides what the detail shows; hk.js only sets the layout state and wires the resize handle.
  function openDetail({ full = false } = {}) {
    if (!shell) return;
    shell.dataset.detail = full ? "full" : "open";
  }
  function closeDetail() {
    if (!shell) return;
    delete shell.dataset.detail;
  }
  function initDetail() {
    const handle = shell.querySelector(".hk-detail__resize");
    const saved = Number(store.get(KEY.listWidth));
    if (saved > 0) shell.style.setProperty("--hk-list-width", `${saved}px`);
    if (!handle) return;
    const main = shell.querySelector(".hk-main");
    const sidebarW = () => (mode() === "wide" && sidebar && getComputedStyle(sidebar).display !== "none" ? sidebar.offsetWidth : 0);
    const minList = 280, minDetail = () => parseFloat(getComputedStyle(shell).getPropertyValue("--hk-shell-detail-min")) * 16 || 360;
    const clamp = (w) => Math.round(Math.min(Math.max(w, minList), shell.clientWidth - sidebarW() - minDetail()));
    const setW = (w, save = true) => {
      const v = clamp(w);
      shell.style.setProperty("--hk-list-width", `${v}px`);
      handle.setAttribute("aria-valuenow", String(v));
      if (save) store.set(KEY.listWidth, String(v));
    };
    handle.setAttribute("role", "separator");
    handle.setAttribute("aria-orientation", "vertical");
    handle.tabIndex = 0;
    if (!handle.hasAttribute("aria-label")) handle.setAttribute("aria-label", "목록 너비 조절");
    handle.setAttribute("aria-valuemin", String(minList));
    let startX = 0, startW = 0;
    handle.addEventListener("pointerdown", (e) => {
      startX = e.clientX; startW = main.offsetWidth;
      handle.setPointerCapture(e.pointerId);
      handle.dataset.dragging = "";
      document.documentElement.dataset.hkResizing = "";
    });
    handle.addEventListener("pointermove", (e) => {
      if (!("dragging" in handle.dataset)) return;
      const dir = getComputedStyle(shell).direction === "rtl" ? -1 : 1;
      setW(startW + (e.clientX - startX) * dir, false);
    });
    const stop = () => {
      if (!("dragging" in handle.dataset)) return;
      delete handle.dataset.dragging;
      delete document.documentElement.dataset.hkResizing;
      setW(main.offsetWidth);
    };
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
    handle.addEventListener("dblclick", () => { shell.style.removeProperty("--hk-list-width"); store.set(KEY.listWidth, null); });
    handle.addEventListener("keydown", (e) => {
      const step = e.shiftKey ? 64 : 16;
      const d = { ArrowLeft: -step, ArrowRight: step }[e.key];
      if (d) { e.preventDefault(); setW(main.offsetWidth + d); }
      else if (e.key === "Home") { e.preventDefault(); setW(minList); }
      else if (e.key === "End") { e.preventDefault(); setW(Infinity); }
    });
  }

  /* ---------------- Chat log: follow output unless the reader scrolled up ---------------- */
  let log, jumpBtn, following = true;
  const nearBottom = () => Number(log?.dataset.hkFollow) || 80;

  function scrollChatToEnd(smooth = false) {
    if (!log) return;
    log.scrollTo({ top: log.scrollHeight, behavior: smooth && !mq("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
    following = true;
    if (jumpBtn) jumpBtn.hidden = true;
  }

  function initChatLog() {
    const found = document.querySelector("[data-hk-chat-log]");
    if (!found || found.dataset.hkReady) return;
    found.dataset.hkReady = "1";
    log = found;
    jumpBtn = document.querySelector('[data-hk-action="chat-jump"]');
    log.addEventListener("scroll", () => {
      following = log.scrollHeight - log.scrollTop - log.clientHeight < nearBottom();
      if (following && jumpBtn) jumpBtn.hidden = true;
    }, { passive: true });
    new MutationObserver(() => {
      if (following) log.scrollTop = log.scrollHeight;
      else if (jumpBtn) jumpBtn.hidden = false;
    }).observe(log, { childList: true, subtree: true, characterData: true });
    // Stay pinned when the log itself shrinks or grows (taller composer, prompts below it).
    if ("ResizeObserver" in window) new ResizeObserver(() => { if (following) log.scrollTop = log.scrollHeight; }).observe(log);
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
      if (ta.dataset.hkReady) return;
      ta.dataset.hkReady = "1";
      // On touch keyboards Enter adds a line and the send button sends (data-hk-enter="send" opts out).
      const touchNewline = () => ta.dataset.hkEnter === "newline" || (ta.dataset.hkEnter !== "send" && mq("(pointer: coarse)").matches);
      if (!ta.hasAttribute("enterkeyhint")) ta.setAttribute("enterkeyhint", touchNewline() ? "enter" : "send");
      autosize(ta);
      ta.addEventListener("input", () => autosize(ta));
      ta.addEventListener("keydown", (e) => {
        // Korean IME: Enter that confirms a syllable must not send (isComposing / keyCode 229).
        if (e.key !== "Enter" || e.shiftKey || e.isComposing || e.keyCode === 229) return;
        if (touchNewline() && !(e.ctrlKey || e.metaKey)) return;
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
      if (e.target instanceof HTMLDialogElement && e.target.matches(".hk-dialog, .hk-palette") && e.target.open) e.target.close("cancel");
    });
  }

  /* ---------------- Menus (native popover, positioned under the invoker) ---------------- */
  function initMenus(root = document) {
    $$(".hk-menu[popover]", root).forEach((menu) => {
      if (menu.dataset.hkReady) return;
      menu.dataset.hkReady = "1";
      const invokerOf = () => $$("[popovertarget]").find((b) => b.getAttribute("popovertarget") === menu.id);
      const place = () => {
        const invoker = invokerOf();
        if (!invoker || !menu.matches(":popover-open")) return;
        if (mq("(max-width: 639.98px)").matches) { menu.removeAttribute("style"); return; } // CSS bottom sheet
        const r = invoker.getBoundingClientRect();
        const w = menu.offsetWidth, gap = 8, room = 8;
        const spaceBelow = window.innerHeight - r.bottom - gap - room, spaceAbove = r.top - gap - room;
        const below = spaceBelow >= menu.scrollHeight || spaceBelow >= spaceAbove;
        const maxH = Math.max(120, below ? spaceBelow : spaceAbove);
        const h = Math.min(menu.scrollHeight, maxH);
        const left = Math.max(room, Math.min(r.right - w, window.innerWidth - w - room));
        Object.assign(menu.style, { position: "fixed", inset: "auto", margin: "0", left: `${left}px`, maxHeight: `${maxH}px`, overflowY: "auto",
          top: `${below ? r.bottom + gap : Math.max(room, r.top - gap - h)}px` });
      };
      const follow = () => requestAnimationFrame(place);
      menu.addEventListener("toggle", (e) => {
        const open = e.newState === "open";
        invokerOf()?.setAttribute("aria-expanded", String(open));
        if (open) {
          place();
          (menu.querySelector('.hk-menu__item[aria-checked="true"]') || menu.querySelector(".hk-menu__item"))?.focus();
          window.addEventListener("scroll", follow, true);
          window.addEventListener("resize", follow);
        } else {
          window.removeEventListener("scroll", follow, true);
          window.removeEventListener("resize", follow);
        }
      });
      menu.addEventListener("keydown", (e) => {
        const items = $$(".hk-menu__item:not(:disabled)", menu);
        const i = items.indexOf(document.activeElement);
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); items[(i + d + items.length) % items.length]?.focus(); }
        else if (e.key === "Home") { e.preventDefault(); items[0]?.focus(); }
        else if (e.key === "End") { e.preventDefault(); items[items.length - 1]?.focus(); }
      });
      menu.addEventListener("click", (e) => {
        const item = e.target.closest(".hk-menu__item");
        if (!item) return;
        if (item.getAttribute("role") === "menuitemradio") {
          const group = item.dataset.group;
          $$('[role="menuitemradio"]', menu).filter((i) => i.dataset.group === group).forEach((i) => i.setAttribute("aria-checked", String(i === item)));
        } else if (item.getAttribute("role") === "menuitemcheckbox") {
          item.setAttribute("aria-checked", String(item.getAttribute("aria-checked") !== "true"));
          return; // checkboxes keep the menu open
        }
        menu.hidePopover();
      });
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
    $$("input[data-hk-text-size]").forEach((i) => { i.checked = i.value === textSize.get(); });
    $$("input[data-hk-density]").forEach((i) => { i.checked = i.value === density.get(); });
  }
  function onChange(e) {
    const i = e.target;
    if (i.matches?.("input[data-hk-accent]") && i.checked) accent.set(i.value);
    else if (i.matches?.("input[data-hk-mode]") && i.checked) theme.set(i.value === "system" ? null : i.value);
    else if (i.matches?.("input[data-hk-text-size]") && i.checked) textSize.set(i.value);
    else if (i.matches?.("input[data-hk-density]") && i.checked) density.set(i.value);
  }

  /* ---------------- Copy: <button data-hk-copy> copies the nearest code block, data-hk-copy="text" or data-hk-copy-target="#id" ---------------- */
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* plain HTTP or denied: fall back */ }
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0;inset:0";
    document.body.append(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove();
    return ok;
  }
  async function onCopy(btn) {
    const sel = btn.dataset.hkCopyTarget;
    const source = sel ? document.querySelector(sel) : btn.closest(".hk-code")?.querySelector("pre") ?? btn.closest(".hk-msg")?.querySelector(".hk-msg__body");
    const text = btn.dataset.hkCopy || source?.innerText || "";
    const ok = text ? await copyText(text) : false;
    btn.dataset.state = ok ? "ok" : "fail";
    announce(ok ? "복사했습니다" : "복사하지 못했습니다");
    clearTimeout(btn._hkCopyTimer);
    btn._hkCopyTimer = setTimeout(() => delete btn.dataset.state, 1400);
  }

  /* ---------------- Keyboard shortcuts: HK.shortcuts.add({ key, mod, label, run }) ---------------- */
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const typing = (t) => t instanceof Element && t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
  const shortcutList = [];
  const shortcuts = {
    // key: "k", "/", "?", "Escape"…; mod: true = Ctrl (⌘ on Mac); global: true = also while typing.
    add(def) { shortcutList.push(def); return () => shortcutList.splice(shortcutList.indexOf(def), 1); },
    list: () => shortcutList.slice(),
    label(def) { return [def.mod ? (isMac ? "⌘" : "Ctrl") : "", def.alt ? (isMac ? "⌥" : "Alt") : "", def.shift ? "Shift" : "", def.key.length === 1 ? def.key.toUpperCase() : def.key].filter(Boolean); },
    show() {
      let d = document.getElementById("hk-shortcuts");
      if (!d) {
        d = document.createElement("dialog");
        d.id = "hk-shortcuts";
        d.className = "hk-dialog";
        d.setAttribute("aria-labelledby", "hk-shortcuts-title");
        d.innerHTML = '<form method="dialog"><div class="hk-dialog__header"><h2 class="hk-dialog__title" id="hk-shortcuts-title"></h2></div><div class="hk-dialog__body"><dl class="hk-shortcuts"></dl></div><div class="hk-dialog__footer"><button class="hk-btn">닫기</button></div></form>';
        document.body.append(d);
      }
      d.querySelector("h2").textContent = "단축키";
      const dl = d.querySelector("dl");
      dl.replaceChildren(...shortcutList.filter((s) => s.label).flatMap((s) => {
        const dt = document.createElement("dt");
        dt.append(...shortcuts.label(s).map((k) => Object.assign(document.createElement("kbd"), { className: "hk-kbd", textContent: k })));
        return [dt, Object.assign(document.createElement("dd"), { textContent: s.label })];
      }));
      openDialog(d);
    },
  };
  shortcuts.add({ key: "?", label: "단축키 보기", run: () => shortcuts.show() });
  function overlayOpen() {
    try { return !!document.querySelector("dialog:modal, :popover-open"); } catch { return !!document.querySelector("dialog[open]"); }
  }
  function onShortcut(e) {
    if (e.defaultPrevented || e.isComposing) return;
    // Dialogs, menus and the drawer own their keys; only modifier shortcuts (⌘K) pass through.
    const busy = overlayOpen() || shell?.dataset.drawer === "open";
    for (const s of shortcutList) {
      const keyMatch = e.key.toLowerCase() === s.key.toLowerCase();
      if (!keyMatch || !!s.mod !== (isMac ? e.metaKey : e.ctrlKey) || !!s.alt !== e.altKey) continue;
      if (s.shift !== undefined && !!s.shift !== e.shiftKey) continue;
      if (!s.global && !s.mod && typing(e.target)) continue;
      if (busy && !s.mod) continue;
      if (s.key === "?" && shortcutList.filter((x) => x.label).length < 2) continue; // nothing to show yet
      e.preventDefault();
      s.run(e);
      return;
    }
  }
  // Show the platform's modifier in hints: <kbd data-hk-mod></kbd> renders ⌘ or Ctrl.
  function syncModKeys(root = document) { $$("[data-hk-mod]", root).forEach((k) => { if (!k.textContent.trim()) k.textContent = isMac ? "⌘" : "Ctrl"; }); }

  /* ---------------- Listbox / command palette ----------------
     <dialog class="hk-palette" data-hk-palette> <input class="hk-palette__input"> <ul class="hk-palette__list" role="listbox"> <li role="option"> …
     ↑↓ move, Enter activates (click), Shift+Enter passes shiftKey. data-hk-filter on the list filters options by text. */
  function initPalettes(root = document) {
    $$("[data-hk-palette]", root).forEach((dlg) => {
      if (dlg.dataset.hkReady) return;
      dlg.dataset.hkReady = "1";
      const input = dlg.querySelector("input");
      const list = dlg.querySelector('[role="listbox"]');
      if (!input || !list) return;
      const empty = dlg.querySelector(".hk-palette__empty");
      if (!list.id) list.id = `hk-lb-${Math.random().toString(36).slice(2, 8)}`;
      input.setAttribute("role", "combobox");
      input.setAttribute("aria-controls", list.id);
      input.setAttribute("aria-expanded", "true");
      input.setAttribute("aria-autocomplete", "list");
      const opts = () => $$('[role="option"]', list).filter((o) => !o.hidden);
      const setActive = (o) => {
        $$('[role="option"]', list).forEach((x) => x.setAttribute("aria-selected", String(x === o)));
        if (o) { if (!o.id) o.id = `${list.id}-${Math.random().toString(36).slice(2, 7)}`; input.setAttribute("aria-activedescendant", o.id); o.scrollIntoView({ block: "nearest" }); }
        else input.removeAttribute("aria-activedescendant");
      };
      const filter = () => {
        if (!("hkFilter" in list.dataset)) return;
        const q = input.value.trim().toLowerCase();
        $$('[role="option"]', list).forEach((o) => { o.hidden = !!q && !o.textContent.toLowerCase().includes(q); });
        if (empty) empty.hidden = opts().length > 0;
      };
      input.addEventListener("input", () => { filter(); setActive(opts()[0]); });
      input.addEventListener("keydown", (e) => {
        const all = opts(), i = all.findIndex((o) => o.getAttribute("aria-selected") === "true");
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); setActive(all[(i + d + all.length) % all.length]); }
        else if (e.key === "Enter" && !e.isComposing && i >= 0) { e.preventDefault(); all[i].dispatchEvent(new MouseEvent("click", { bubbles: true, shiftKey: e.shiftKey })); }
      });
      list.addEventListener("pointermove", (e) => { const o = e.target.closest('[role="option"]'); if (o && o.getAttribute("aria-selected") !== "true") setActive(o); });
      list.addEventListener("click", (e) => { if (e.target.closest('[role="option"]') && !dlg.hasAttribute("data-hk-keep-open")) dlg.close(); });
      dlg.addEventListener("close", () => { input.value = ""; filter(); });
      dlg._hkOpen = () => { openDialog(dlg); input.focus(); filter(); setActive(opts()[0]); };
      if (dlg.dataset.hkPalette === "mod+k" || dlg.dataset.hkPalette === "") {
        shortcuts.add({ key: "k", mod: true, global: true, label: dlg.getAttribute("aria-label") || "찾기", run: () => (dlg.open ? dlg.close() : dlg._hkOpen()) });
      }
    });
  }
  function openPalette(dlg = document.querySelector("[data-hk-palette]")) { dlg?._hkOpen?.(); }

  /* ---------------- Text size and density (per device, saved) ---------------- */
  const textSize = {
    get() { const v = store.get(KEY.textSize); return v in TEXT_SIZES ? v : "md"; },
    set(v) {
      if (!(v in TEXT_SIZES)) v = "md";
      if (v === "md") document.documentElement.style.removeProperty("--hk-text-scale");
      else document.documentElement.style.setProperty("--hk-text-scale", String(TEXT_SIZES[v]));
      store.set(KEY.textSize, v === "md" ? null : v);
      syncPickers();
    },
  };
  const density = {
    get() { return document.documentElement.dataset.density === "compact" ? "compact" : "comfortable"; },
    // set(null) returns to the product default from the HTML.
    set(v) {
      const value = v === "compact" || v === "comfortable" ? v : htmlDensity;
      setDensityAttr(value);
      store.set(KEY.density, v && value !== htmlDensity ? value : null);
      syncPickers();
    },
  };

  /* ---------------- Global delegation ---------------- */
  function onClick(e) {
    const copyBtn = e.target.closest("[data-hk-copy]");
    if (copyBtn) { e.preventDefault(); onCopy(copyBtn); return; }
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
      case "palette-open": openPalette(el.dataset.hkTarget ? document.getElementById(el.dataset.hkTarget) : undefined); break;
      case "shortcuts-open": shortcuts.show(); break;
      case "detail-back": case "detail-close": {
        // Let the app route first; it can call preventDefault() and handle navigation itself.
        const ev = new CustomEvent("hk:detail-close", { cancelable: true, bubbles: true });
        if ((shell || document).dispatchEvent(ev)) closeDetail();
        break;
      }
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

  // init() is safe to call any number of times: global listeners attach once, and each element
  // initialises once (data-hk-ready). New markup added later (SPA routes, React renders) is picked
  // up automatically by a MutationObserver, so frameworks need no extra calls.
  let started = false, scanQueued = false;
  function scan() {
    scanQueued = false;
    if (shell && !document.contains(shell)) shell = null;
    if (log && !document.contains(log)) log = null;
    initShell();
    initChatLog();
    initComposers();
    initTabs();
    initMenus();
    initPalettes();
    syncModKeys();
    syncPickers();
  }
  function init() {
    scan();
    if (started) return;
    started = true;
    initDialogs();
    initTooltips();
    theme.set(store.get(KEY.theme));
    mq("(prefers-color-scheme: dark)").addEventListener("change", () => theme.set(store.get(KEY.theme)));
    document.addEventListener("click", onClick);
    document.addEventListener("change", onChange);
    document.addEventListener("keydown", onKeydown);
    document.addEventListener("keydown", onShortcut);
    new MutationObserver((records) => {
      if (scanQueued) return;
      if (!records.some((r) => r.addedNodes.length)) return;
      scanQueued = true;
      requestAnimationFrame(scan);
    }).observe(document.body, { childList: true, subtree: true });
    // Keep tabs in sync: a theme or size picked in one tab applies to the others.
    window.addEventListener("storage", (e) => {
      if (e.key === KEY.theme) theme.set(e.newValue);
      else if (e.key === KEY.accent) { if (e.newValue && ACCENT_NAME.test(e.newValue)) document.documentElement.dataset.accent = e.newValue; else accent.set(null); syncPickers(); }
      else if (e.key === KEY.textSize) textSize.set(e.newValue || "md");
      else if (e.key === KEY.density) { setDensityAttr(e.newValue || htmlDensity); syncPickers(); }
    });
  }

  window.HK = { version: "0.4.1", accent, textSize, density, shortcuts, copy: copyText, openPalette, openDetail, closeDetail, init, initTabs, initMenus, openDialog, announce, toast, theme, openDrawer, closeDrawer, setChatOpen, expandSheet, collapseSheet, scrollChatToEnd };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
