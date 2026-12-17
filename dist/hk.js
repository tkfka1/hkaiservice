/*! hkaiservice v0.6.0 | MIT | generated from src/js by scripts/build.mjs, do not edit */
(() => {
  // src/js/state.js
  var state = {
    shell: null,
    sidebar: null,
    scrim: null,
    log: null
  };

  // src/js/announce.js
  var region;
  function announce(text) {
    if (!region) {
      region = document.createElement("div");
      region.className = "hk-visually-hidden";
      region.setAttribute("role", "status");
      region.setAttribute("aria-live", "polite");
      document.body.append(region);
    }
    region.textContent = "";
    setTimeout(() => {
      region.textContent = text;
    }, 50);
  }

  // src/js/util.js
  var WIDE = "(min-width: 1200px)";
  var COMPACT = "(max-width: 899.98px)";
  var KEY = {
    sidebar: "hk:sidebar",
    chat: "hk:chat",
    theme: "hk:theme",
    accent: "hk:accent",
    textSize: "hk:text-size",
    density: "hk:density",
    listWidth: "hk:list-width"
  };
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), summary';
  var store = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
      } catch {
      }
    }
  };
  var mq = (q) => window.matchMedia(q);
  var $$ = (sel, root2 = document) => Array.from(root2.querySelectorAll(sel));
  var root = document.documentElement;
  var mode = () => mq(WIDE).matches ? "wide" : mq(COMPACT).matches ? "compact" : "medium";
  var isTyping = (t) => t instanceof Element && !!t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
  function overlayOpen() {
    try {
      return !!document.querySelector("dialog:modal, :popover-open");
    } catch {
      return !!document.querySelector("dialog[open]");
    }
  }

  // src/js/prefs.js
  var TEXT_SIZES = { sm: 0.9, md: 1, lg: 1.1 };
  var ACCENT_NAME = /^[a-z][a-z0-9-]*$/;
  var DEFAULT_ACCENT = "classic";
  var ACCENT_ALIASES = { blue: "classic", teal: "sage", green: "sage", orange: "mocha", pink: "magenta" };
  var canonical = (name) => ACCENT_ALIASES[name] ?? name;
  var htmlAccent = canonical(root.dataset.accent || DEFAULT_ACCENT);
  var htmlDensity = root.dataset.density || "comfortable";
  function setDensityAttr(v) {
    if (v === "compact") root.dataset.density = "compact";
    else delete root.dataset.density;
  }
  function setAccentAttr(v) {
    if (v === DEFAULT_ACCENT) delete root.dataset.accent;
    else root.dataset.accent = v;
  }
  function applySaved() {
    const t = store.get(KEY.theme);
    if (t === "light" || t === "dark") root.dataset.theme = t;
    const a = store.get(KEY.accent);
    if (a && ACCENT_NAME.test(a)) setAccentAttr(canonical(a));
    const d = store.get(KEY.density);
    if (d === "compact" || d === "comfortable") setDensityAttr(d);
    const s = store.get(KEY.textSize);
    if (s in TEXT_SIZES) root.style.setProperty("--hk-text-scale", String(TEXT_SIZES[s]));
  }
  var theme = {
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
    }
  };
  var accent = {
    get() {
      return canonical(root.dataset.accent || DEFAULT_ACCENT);
    },
    /** set(name) saves the user's choice; set(null) returns to the product default from the HTML. */
    set(name) {
      const value = name && ACCENT_NAME.test(name) ? canonical(name) : htmlAccent;
      setAccentAttr(value);
      store.set(KEY.accent, name && value !== htmlAccent ? value : null);
      syncPickers();
    }
  };
  var textSize = {
    get() {
      const v = store.get(KEY.textSize);
      return v in TEXT_SIZES ? v : "md";
    },
    /** "sm" | "md" | "lg". */
    set(v) {
      if (!(v in TEXT_SIZES)) v = "md";
      if (v === "md") root.style.removeProperty("--hk-text-scale");
      else root.style.setProperty("--hk-text-scale", String(TEXT_SIZES[v]));
      store.set(KEY.textSize, v === "md" ? null : v);
      syncPickers();
    }
  };
  var density = {
    get() {
      return root.dataset.density === "compact" ? "compact" : "comfortable";
    },
    /** "compact" | "comfortable" | null (product default from the HTML). */
    set(v) {
      const value = v === "compact" || v === "comfortable" ? v : htmlDensity;
      setDensityAttr(value);
      store.set(KEY.density, v && value !== htmlDensity ? value : null);
      syncPickers();
    }
  };
  function syncPickers() {
    const checked = { "data-hk-accent": accent.get(), "data-hk-mode": root.dataset.theme || "system", "data-hk-text-size": textSize.get(), "data-hk-density": density.get() };
    for (const [attr, value] of Object.entries(checked)) $$(`input[${attr}]`).forEach((i) => {
      i.checked = i.value === value;
    });
  }
  function onPickerChange(e) {
    const i = e.target;
    if (!i.matches?.("input:checked")) return;
    if (i.matches("[data-hk-accent]")) accent.set(i.value);
    else if (i.matches("[data-hk-mode]")) theme.set(i.value === "system" ? null : i.value);
    else if (i.matches("[data-hk-text-size]")) textSize.set(i.value);
    else if (i.matches("[data-hk-density]")) density.set(i.value);
  }
  function onStorage(e) {
    if (e.key === KEY.theme) theme.set(e.newValue);
    else if (e.key === KEY.accent) {
      setAccentAttr(e.newValue && ACCENT_NAME.test(e.newValue) ? canonical(e.newValue) : htmlAccent);
      syncPickers();
    } else if (e.key === KEY.textSize) textSize.set(e.newValue || "md");
    else if (e.key === KEY.density) {
      setDensityAttr(e.newValue || htmlDensity);
      syncPickers();
    }
  }

  // src/js/chat.js
  var jumpBtn = null;
  var following = true;
  var nearBottom = () => Number(state.log?.dataset.hkFollow) || 80;
  function scrollChatToEnd(smooth = false) {
    const log = state.log;
    if (!log) return;
    const behavior = smooth && !mq("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto";
    log.scrollTo({ top: log.scrollHeight, behavior });
    following = true;
    if (jumpBtn) jumpBtn.hidden = true;
  }
  function initChatLog() {
    if (state.log && !document.contains(state.log)) state.log = null;
    const log = document.querySelector("[data-hk-chat-log]");
    if (!log || log.dataset.hkReady) return;
    log.dataset.hkReady = "1";
    state.log = log;
    jumpBtn = document.querySelector('[data-hk-action="chat-jump"]');
    const pin = () => {
      if (following) log.scrollTop = log.scrollHeight;
    };
    log.addEventListener("scroll", () => {
      following = log.scrollHeight - log.scrollTop - log.clientHeight < nearBottom();
      if (following && jumpBtn) jumpBtn.hidden = true;
    }, { passive: true });
    new MutationObserver(() => {
      if (following) pin();
      else if (jumpBtn) jumpBtn.hidden = false;
    }).observe(log, { childList: true, subtree: true, characterData: true });
    if ("ResizeObserver" in window) {
      new ResizeObserver(pin).observe(log);
      const footer = document.querySelector(".hk-chat__footer");
      if (footer) {
        new ResizeObserver(([entry]) => {
          const h = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
          log.parentElement.style.setProperty("--_composer-h", `${Math.round(h)}px`);
        }).observe(footer);
      }
    }
    scrollChatToEnd();
  }
  var supportsFieldSizing = CSS.supports?.("field-sizing", "content");
  function autosize(ta) {
    if (supportsFieldSizing) return;
    ta.style.height = "auto";
    ta.style.height = `${ta.scrollHeight}px`;
  }
  function initComposers() {
    $$("[data-hk-composer-input]").forEach((ta) => {
      if (ta.dataset.hkReady) return;
      ta.dataset.hkReady = "1";
      const touchNewline = () => ta.dataset.hkEnter === "newline" || ta.dataset.hkEnter !== "send" && mq("(pointer: coarse)").matches;
      if (!ta.hasAttribute("enterkeyhint")) ta.setAttribute("enterkeyhint", touchNewline() ? "enter" : "send");
      autosize(ta);
      ta.addEventListener("input", () => autosize(ta));
      ta.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" || e.shiftKey || e.isComposing || e.keyCode === 229) return;
        if (touchNewline() && !(e.ctrlKey || e.metaKey)) return;
        e.preventDefault();
        ta.form?.requestSubmit();
      });
      ta.closest(".hk-composer")?.addEventListener("pointerdown", (e) => {
        if (e.target === ta || e.target.closest("button, a, input, select, [role=button]")) return;
        e.preventDefault();
        ta.focus();
      });
      ta.form?.addEventListener("reset", () => requestAnimationFrame(() => autosize(ta)));
    });
  }

  // src/js/shell.js
  var lastInvoker = null;
  var inertedByDrawer = [];
  var savedOverflow = null;
  var lastMode = null;
  var globalListeners = false;
  function setLabel(btn, open) {
    const label = open ? btn.dataset.hkLabelOpen : btn.dataset.hkLabelClosed;
    if (label) btn.setAttribute("aria-label", label);
  }
  function syncButtons() {
    const { shell } = state;
    if (!shell) return;
    const open = {
      "nav-toggle": mode() === "wide" ? shell.dataset.sidebar !== "collapsed" : shell.dataset.drawer === "open",
      "chat-toggle": shell.dataset.chat !== "closed",
      "sheet-toggle": shell.dataset.sheet === "expanded"
    };
    for (const [action, isOpen] of Object.entries(open)) {
      $$(`[data-hk-action="${action}"]`).forEach((b) => {
        b.setAttribute("aria-expanded", String(isOpen));
        setLabel(b, isOpen);
      });
    }
  }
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
  function openDrawer(invoker) {
    const { shell, sidebar } = state;
    if (!sidebar || mode() === "wide") return;
    lastInvoker = invoker || document.activeElement;
    shell.dataset.drawer = "open";
    sidebar.setAttribute("role", "dialog");
    sidebar.setAttribute("aria-modal", "true");
    if (!sidebar.hasAttribute("aria-label")) sidebar.setAttribute("aria-label", sidebar.dataset.hkDrawerLabel || "\uBA54\uB274");
    setInertOutsideSidebar(true);
    savedOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const target = sidebar.querySelector('[aria-current="page"]') || sidebar.querySelector(FOCUSABLE);
    requestAnimationFrame(() => target?.focus());
    syncButtons();
  }
  function closeDrawer({ restoreFocus = true } = {}) {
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
  function toggleNav(invoker) {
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
  function setChatOpen(open) {
    const { shell } = state;
    if (!shell) return;
    if (mode() === "compact") {
      open ? expandSheet() : collapseSheet();
      return;
    }
    if (open) delete shell.dataset.chat;
    else shell.dataset.chat = "closed";
    store.set(KEY.chat, open ? null : "closed");
    syncButtons();
    if (open) shell.querySelector("[data-hk-composer-input]")?.focus();
  }
  function setSheetModal(on) {
    const chat = state.shell.querySelector(".hk-chat");
    const main = state.shell.querySelector(".hk-main");
    if (on) {
      chat?.setAttribute("role", "dialog");
      chat?.setAttribute("aria-modal", "true");
      main?.setAttribute("inert", "");
    } else {
      chat?.removeAttribute("role");
      chat?.removeAttribute("aria-modal");
      main?.removeAttribute("inert");
    }
  }
  function expandSheet() {
    const { shell } = state;
    if (!shell || mode() !== "compact" || shell.dataset.sheet === "expanded") return;
    shell.dataset.sheet = "expanded";
    setSheetModal(true);
    syncButtons();
    scrollChatToEnd();
    requestAnimationFrame(() => scrollChatToEnd());
  }
  function collapseSheet() {
    const { shell } = state;
    if (!shell) return;
    if (shell.dataset.sheet === "expanded") setSheetModal(false);
    delete shell.dataset.sheet;
    syncButtons();
  }
  function initSheet() {
    const { shell, scrim } = state;
    const chat = shell.querySelector(".hk-chat");
    const header = chat?.querySelector(".hk-chat__header");
    if (!chat || !header) return;
    const onControl = (e) => e.target.closest("button, a, input");
    let startY = null;
    let moved = 0;
    let suppressClick = false;
    const reset = () => {
      startY = null;
      delete chat.dataset.dragging;
      chat.style.transform = "";
    };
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
      const offset = shell.dataset.sheet === "expanded" ? Math.max(0, moved) : Math.min(0, moved);
      chat.style.transform = `translateY(${Math.round(offset * 0.5)}px)`;
    });
    header.addEventListener("pointerup", () => {
      if (startY === null) return;
      reset();
      if (Math.abs(moved) < 8) return;
      suppressClick = true;
      setTimeout(() => {
        suppressClick = false;
      }, 400);
      const expanded = shell.dataset.sheet === "expanded";
      if (!expanded && moved < -40) expandSheet();
      else if (expanded && moved > 40) collapseSheet();
    });
    header.addEventListener("pointercancel", () => {
      moved = 0;
      reset();
    });
    header.addEventListener("click", (e) => {
      if (mode() !== "compact" || suppressClick || onControl(e)) return;
      shell.dataset.sheet === "expanded" ? collapseSheet() : expandSheet();
    });
    chat.addEventListener("focusin", (e) => {
      if (mode() === "compact" && e.target.matches("[data-hk-composer-input]")) expandSheet();
    });
    scrim?.addEventListener("click", () => {
      if (shell.dataset.sheet === "expanded") collapseSheet();
    });
    const FIELD = "input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]), textarea, select, [contenteditable]";
    const main = shell.querySelector(".hk-main");
    main?.addEventListener("focusin", (e) => {
      if (e.target.matches(FIELD)) shell.dataset.mainFocus = "";
    });
    main?.addEventListener("focusout", (e) => {
      if (!e.relatedTarget?.matches?.(FIELD) || !main.contains(e.relatedTarget)) delete shell.dataset.mainFocus;
    });
  }
  function openDetail({ full = false } = {}) {
    if (state.shell) state.shell.dataset.detail = full ? "full" : "open";
  }
  function closeDetail() {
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
    const sidebarWidth = () => mode() === "wide" && sidebar && getComputedStyle(sidebar).display !== "none" ? sidebar.offsetWidth : 0;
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
    if (!handle.hasAttribute("aria-label")) handle.setAttribute("aria-label", "\uBAA9\uB85D \uB108\uBE44 \uC870\uC808");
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
    handle.addEventListener("dblclick", () => {
      shell.style.removeProperty("--hk-list-width");
      store.set(KEY.listWidth, null);
    });
    handle.addEventListener("keydown", (e) => {
      const step = e.shiftKey ? 64 : 16;
      const delta = { ArrowLeft: -step, ArrowRight: step }[e.key];
      const target = delta ? main.offsetWidth + delta : e.key === "Home" ? MIN_LIST : e.key === "End" ? Infinity : null;
      if (target === null) return;
      e.preventDefault();
      setWidth(target);
    });
  }
  function onModeChange() {
    const { shell, sidebar } = state;
    if (!shell) return;
    const m = mode();
    if (lastMode === "wide" && m !== "wide" && sidebar?.contains(document.activeElement) && shell.dataset.drawer !== "open") {
      shell.querySelector('.hk-main [data-hk-action="nav-toggle"]')?.focus();
    }
    lastMode = m;
    if (m === "wide") closeDrawer({ restoreFocus: false });
    if (m !== "compact") collapseSheet();
    syncButtons();
    updateViewport();
  }
  var viewportFrame = 0;
  var fullProbe = null;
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
      const keyboard = mode() === "compact" && fullHeight() - vv.height > 80;
      const style = state.shell.style;
      if (keyboard) {
        style.setProperty("--hk-viewport-height", `${Math.round(vv.height)}px`);
        style.transform = vv.offsetTop ? `translateY(${Math.round(vv.offsetTop)}px)` : "";
      } else {
        style.removeProperty("--hk-viewport-height");
        style.transform = "";
      }
    });
  }
  function initShell() {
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
      if (shell.dataset.drawer !== "open" || e.key !== "Tab") return;
      const items = $$(FOCUSABLE, sidebar).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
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

  // src/js/tabs.js
  function syncUrl(name, id, isFirst) {
    const url = new URL(location.href);
    if (isFirst) url.searchParams.delete(name);
    else url.searchParams.set(name, id);
    history.replaceState(history.state, "", url);
  }
  function initTabs(root2 = document) {
    $$("[data-hk-tabs]", root2).forEach((tabs) => {
      const list2 = tabs.querySelector('[role="tablist"]');
      if (!list2 || list2.dataset.hkReady) return;
      list2.dataset.hkReady = "1";
      const tabEls = $$('[role="tab"]', list2);
      const urlName = tabs.dataset.hkUrl;
      const select = (tab, focus, fromUser) => {
        tabEls.forEach((t) => {
          const on = t === tab;
          t.setAttribute("aria-selected", String(on));
          t.tabIndex = on ? 0 : -1;
          const panel = document.getElementById(t.getAttribute("aria-controls"));
          if (panel) panel.hidden = !on;
        });
        if (focus) tab.focus();
        if (urlName && fromUser) syncUrl(urlName, tab.id, tab === tabEls[0]);
      };
      list2.addEventListener("click", (e) => {
        const t = e.target.closest('[role="tab"]');
        if (t) select(t, false, true);
      });
      list2.addEventListener("keydown", (e) => {
        const i = tabEls.indexOf(document.activeElement);
        if (i < 0) return;
        const rtl = getComputedStyle(list2).direction === "rtl";
        const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
        const j = step ? (i + step + tabEls.length) % tabEls.length : e.key === "Home" ? 0 : e.key === "End" ? tabEls.length - 1 : null;
        if (j === null) return;
        e.preventDefault();
        select(tabEls[j], true, true);
      });
      const fromUrl = urlName && tabEls.find((t) => t.id && t.id === new URLSearchParams(location.search).get(urlName));
      select(fromUrl || tabEls.find((t) => t.getAttribute("aria-selected") === "true") || tabEls[0]);
    });
  }

  // src/js/dialogs.js
  function openDialog(d) {
    if (!d || d.open) return;
    d.showModal();
    if (!d.querySelector("[autofocus]")) {
      d.tabIndex = -1;
      d.focus();
    }
  }
  function initDialogs() {
    document.addEventListener("click", (e) => {
      const d = e.target;
      if (d instanceof HTMLDialogElement && d.open && d.matches(".hk-dialog, .hk-palette")) d.close("cancel");
    });
  }

  // src/js/menus.js
  var GAP = 8;
  var ROOM = 8;
  function place(menu, invoker) {
    if (!invoker || !menu.matches(":popover-open")) return;
    if (mq("(max-width: 639.98px)").matches) {
      menu.removeAttribute("style");
      return;
    }
    const r = invoker.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom - GAP - ROOM;
    const spaceAbove = r.top - GAP - ROOM;
    const below = spaceBelow >= menu.scrollHeight || spaceBelow >= spaceAbove;
    const maxH = Math.max(120, below ? spaceBelow : spaceAbove);
    const h = Math.min(menu.scrollHeight, maxH);
    const w = menu.offsetWidth;
    Object.assign(menu.style, {
      position: "fixed",
      inset: "auto",
      margin: "0",
      left: `${Math.max(ROOM, Math.min(r.right - w, window.innerWidth - w - ROOM))}px`,
      top: `${below ? r.bottom + GAP : Math.max(ROOM, r.top - GAP - h)}px`,
      maxHeight: `${maxH}px`,
      overflowY: "auto"
    });
  }
  function onItemClick(menu, e) {
    const item = e.target.closest(".hk-menu__item");
    if (!item) return;
    const role = item.getAttribute("role");
    if (role === "menuitemradio") {
      $$('[role="menuitemradio"]', menu).filter((i) => i.dataset.group === item.dataset.group).forEach((i) => i.setAttribute("aria-checked", String(i === item)));
    } else if (role === "menuitemcheckbox") {
      item.setAttribute("aria-checked", String(item.getAttribute("aria-checked") !== "true"));
      return;
    }
    menu.hidePopover();
  }
  function onMenuKey(menu, e) {
    const items = $$(".hk-menu__item:not(:disabled)", menu);
    const i = items.indexOf(document.activeElement);
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    const next = step ? items[(i + step + items.length) % items.length] : e.key === "Home" ? items[0] : e.key === "End" ? items[items.length - 1] : null;
    if (!next) return;
    e.preventDefault();
    next.focus();
  }
  function initMenus(root2 = document) {
    $$(".hk-menu[popover]", root2).forEach((menu) => {
      if (menu.dataset.hkReady) return;
      menu.dataset.hkReady = "1";
      const invoker = () => $$("[popovertarget]").find((b) => b.getAttribute("popovertarget") === menu.id);
      const follow = () => requestAnimationFrame(() => place(menu, invoker()));
      menu.addEventListener("toggle", (e) => {
        const open = e.newState === "open";
        invoker()?.setAttribute("aria-expanded", String(open));
        if (open) {
          place(menu, invoker());
          (menu.querySelector('.hk-menu__item[aria-checked="true"]') || menu.querySelector(".hk-menu__item"))?.focus();
          window.addEventListener("scroll", follow, true);
          window.addEventListener("resize", follow);
        } else {
          window.removeEventListener("scroll", follow, true);
          window.removeEventListener("resize", follow);
        }
      });
      menu.addEventListener("keydown", (e) => onMenuKey(menu, e));
      menu.addEventListener("click", (e) => onItemClick(menu, e));
    });
  }

  // src/js/feedback.js
  var tip = null;
  var tipTimer = 0;
  function showTip(el) {
    const text = el.dataset.hkTooltip || el.getAttribute("aria-label");
    if (!text) return;
    tip ?? (tip = Object.assign(document.createElement("span"), { className: "hk-tooltip" }));
    tip.setAttribute("aria-hidden", "true");
    tip.textContent = text;
    document.body.append(tip);
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    tip.style.left = `${Math.max(4, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 4))}px`;
    tip.style.top = `${r.bottom + 6 + h > window.innerHeight ? r.top - 6 - h : r.bottom + 6}px`;
  }
  function hideTip() {
    clearTimeout(tipTimer);
    tip?.remove();
  }
  function initTooltips() {
    if (!mq("(hover: hover)").matches) return;
    document.addEventListener("pointerover", (e) => {
      const el = e.target.closest("[data-hk-tooltip]");
      if (!el) return;
      clearTimeout(tipTimer);
      tipTimer = setTimeout(() => showTip(el), 400);
    });
    document.addEventListener("pointerout", (e) => {
      if (e.target.closest("[data-hk-tooltip]")) hideTip();
    });
    document.addEventListener("focusin", (e) => {
      const el = e.target.closest?.("[data-hk-tooltip]");
      if (el?.matches(":focus-visible")) showTip(el);
    });
    document.addEventListener("focusout", hideTip);
    window.addEventListener("scroll", hideTip, true);
  }
  var toastRegion = null;
  function toast(message, { duration = 5e3, closeLabel = "\uB2EB\uAE30", action } = {}) {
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
    let timer = 0;
    const remove = () => {
      clearTimeout(timer);
      el.remove();
    };
    el.append(text);
    if (action) {
      const act = Object.assign(document.createElement("button"), { type: "button", className: "hk-toast__action", textContent: action.label });
      act.addEventListener("click", () => {
        remove();
        action.onClick?.();
      });
      el.append(act);
    }
    el.append(close);
    toastRegion.append(el);
    const arm = () => {
      timer = setTimeout(remove, duration);
    };
    close.addEventListener("click", remove);
    el.addEventListener("pointerenter", () => clearTimeout(timer));
    el.addEventListener("pointerleave", arm);
    el.addEventListener("focusin", () => clearTimeout(timer));
    el.addEventListener("focusout", arm);
    arm();
    return remove;
  }

  // src/js/copy.js
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
    }
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0;inset:0";
    document.body.append(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
  var timers = /* @__PURE__ */ new WeakMap();
  async function onCopyClick(btn) {
    const sel = btn.dataset.hkCopyTarget;
    const source = sel ? document.querySelector(sel) : btn.closest(".hk-code")?.querySelector("pre") ?? btn.closest(".hk-msg")?.querySelector(".hk-msg__body");
    const text = btn.dataset.hkCopy || source?.innerText || "";
    const ok = text ? await copyText(text) : false;
    btn.dataset.state = ok ? "ok" : "fail";
    announce(ok ? "\uBCF5\uC0AC\uD588\uC2B5\uB2C8\uB2E4" : "\uBCF5\uC0AC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4");
    clearTimeout(timers.get(btn));
    timers.set(btn, setTimeout(() => delete btn.dataset.state, 1400));
  }

  // src/js/keyboard.js
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  var list = [];
  function keysOf(def) {
    return [
      def.mod ? isMac ? "\u2318" : "Ctrl" : "",
      def.alt ? isMac ? "\u2325" : "Alt" : "",
      def.shift ? "Shift" : "",
      def.key.length === 1 ? def.key.toUpperCase() : def.key
    ].filter(Boolean);
  }
  function helpDialog() {
    let d = document.getElementById("hk-shortcuts");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "hk-shortcuts";
    d.className = "hk-dialog";
    d.setAttribute("aria-labelledby", "hk-shortcuts-title");
    d.innerHTML = '<form method="dialog"><div class="hk-dialog__header"><h2 class="hk-dialog__title" id="hk-shortcuts-title">\uB2E8\uCD95\uD0A4</h2></div><div class="hk-dialog__body"><dl class="hk-shortcuts"></dl></div><div class="hk-dialog__footer"><button class="hk-btn">\uB2EB\uAE30</button></div></form>';
    document.body.append(d);
    return d;
  }
  var shortcuts = {
    /** { key, mod?, alt?, shift?, global?, label?, run }. mod = Ctrl (⌘ on Mac); global = also while typing. Returns a remover. */
    add(def) {
      list.push(def);
      return () => {
        const i = list.indexOf(def);
        if (i >= 0) list.splice(i, 1);
      };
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
    }
  };
  shortcuts.add({ key: "?", label: "\uB2E8\uCD95\uD0A4 \uBCF4\uAE30", run: () => shortcuts.show() });
  function onShortcut(e) {
    if (e.defaultPrevented || e.isComposing) return;
    const busy = overlayOpen() || state.shell?.dataset.drawer === "open";
    const labelled = list.filter((s) => s.label).length;
    for (const s of list) {
      if (e.key.toLowerCase() !== s.key.toLowerCase()) continue;
      if (!!s.mod !== (isMac ? e.metaKey : e.ctrlKey) || !!s.alt !== e.altKey) continue;
      if (s.shift !== void 0 && !!s.shift !== e.shiftKey) continue;
      if (!s.mod && (!s.global && isTyping(e.target) || busy)) continue;
      if (s.key === "?" && labelled < 2) continue;
      e.preventDefault();
      s.run(e);
      return;
    }
  }
  function onEscape(e) {
    const { shell } = state;
    if (e.key !== "Escape" || e.defaultPrevented || !shell || overlayOpen()) return;
    if (shell.dataset.drawer === "open") {
      e.preventDefault();
      closeDrawer();
      return;
    }
    if (shell.dataset.sheet === "expanded" && shell.querySelector(".hk-chat")?.contains(document.activeElement)) {
      e.preventDefault();
      collapseSheet();
    }
  }
  function syncModKeys(root2 = document) {
    $$("[data-hk-mod]", root2).forEach((k) => {
      if (!k.textContent.trim()) k.textContent = isMac ? "\u2318" : "Ctrl";
    });
  }

  // src/js/palette.js
  var uid = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
  function wire(dlg) {
    const input = dlg.querySelector("input");
    const list2 = dlg.querySelector('[role="listbox"]');
    if (!input || !list2) return;
    const empty = dlg.querySelector(".hk-palette__empty");
    list2.id || (list2.id = uid("hk-lb"));
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-controls", list2.id);
    input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-autocomplete", "list");
    const all = () => $$('[role="option"]', list2);
    const visible = () => all().filter((o) => !o.hidden);
    const setActive = (o) => {
      all().forEach((x) => x.setAttribute("aria-selected", String(x === o)));
      if (!o) {
        input.removeAttribute("aria-activedescendant");
        return;
      }
      o.id || (o.id = uid(list2.id));
      input.setAttribute("aria-activedescendant", o.id);
      o.scrollIntoView({ block: "nearest" });
    };
    const filter = () => {
      if (!("hkFilter" in list2.dataset)) return;
      const q = input.value.trim().toLowerCase();
      all().forEach((o) => {
        o.hidden = !!q && !o.textContent.toLowerCase().includes(q);
      });
      if (empty) empty.hidden = visible().length > 0;
    };
    input.addEventListener("input", () => {
      filter();
      setActive(visible()[0]);
    });
    input.addEventListener("keydown", (e) => {
      const opts = visible();
      const i = opts.findIndex((o) => o.getAttribute("aria-selected") === "true");
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (step) {
        e.preventDefault();
        setActive(opts[(i + step + opts.length) % opts.length]);
      } else if (e.key === "Enter" && !e.isComposing && i >= 0) {
        e.preventDefault();
        opts[i].dispatchEvent(new MouseEvent("click", { bubbles: true, shiftKey: e.shiftKey }));
      }
    });
    list2.addEventListener("pointermove", (e) => {
      const o = e.target.closest('[role="option"]');
      if (o && o.getAttribute("aria-selected") !== "true") setActive(o);
    });
    list2.addEventListener("click", (e) => {
      if (e.target.closest('[role="option"]') && !dlg.hasAttribute("data-hk-keep-open")) dlg.close();
    });
    dlg.addEventListener("close", () => {
      input.value = "";
      filter();
    });
    dlg._hkOpen = () => {
      openDialog(dlg);
      input.focus();
      filter();
      setActive(visible()[0]);
    };
    if (dlg.dataset.hkPalette === "" || dlg.dataset.hkPalette === "mod+k") {
      shortcuts.add({ key: "k", mod: true, global: true, label: dlg.getAttribute("aria-label") || "\uCC3E\uAE30", run: () => dlg.open ? dlg.close() : dlg._hkOpen() });
    }
  }
  function initPalettes(root2 = document) {
    $$("[data-hk-palette]", root2).forEach((dlg) => {
      if (dlg.dataset.hkReady) return;
      dlg.dataset.hkReady = "1";
      wire(dlg);
    });
  }
  function openPalette(dlg = document.querySelector("[data-hk-palette]")) {
    dlg?._hkOpen?.();
  }

  // src/js/index.js
  applySaved();
  function onClick(e) {
    const copyBtn = e.target.closest("[data-hk-copy]");
    if (copyBtn) {
      e.preventDefault();
      onCopyClick(copyBtn);
      return;
    }
    const el = e.target.closest("[data-hk-action], [data-hk-dialog-open]");
    if (!el) return;
    if (el.dataset.hkDialogOpen) {
      openDialog(document.getElementById(el.dataset.hkDialogOpen));
      return;
    }
    const { shell } = state;
    switch (el.dataset.hkAction) {
      case "nav-toggle":
        toggleNav(el);
        break;
      case "nav-close":
        closeDrawer();
        break;
      case "chat-toggle":
        setChatOpen(shell?.dataset.chat === "closed");
        break;
      case "sheet-toggle":
        shell?.dataset.sheet === "expanded" ? collapseSheet() : expandSheet();
        break;
      case "chat-jump":
        scrollChatToEnd(true);
        break;
      case "theme-toggle":
        theme.set(theme.get() === "dark" ? "light" : "dark");
        break;
      case "palette-open":
        openPalette(el.dataset.hkTarget ? document.getElementById(el.dataset.hkTarget) : void 0);
        break;
      case "shortcuts-open":
        shortcuts.show();
        break;
      case "detail-back":
      case "detail-close": {
        const ev = new CustomEvent("hk:detail-close", { cancelable: true, bubbles: true });
        if ((shell || document).dispatchEvent(ev)) closeDetail();
        break;
      }
      default:
        break;
    }
  }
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
  var started = false;
  var scanQueued = false;
  function init() {
    scan();
    if (started) return;
    started = true;
    initDialogs();
    initTooltips();
    theme.set(store.get(KEY.theme));
    mq("(prefers-color-scheme: dark)").addEventListener("change", () => theme.set(store.get(KEY.theme)));
    document.addEventListener("click", onClick);
    document.addEventListener("change", onPickerChange);
    document.addEventListener("keydown", onEscape);
    document.addEventListener("keydown", onShortcut);
    window.addEventListener("storage", onStorage);
    new MutationObserver((records) => {
      if (scanQueued || !records.some((r) => r.addedNodes.length)) return;
      scanQueued = true;
      requestAnimationFrame(() => {
        scanQueued = false;
        scan();
      });
    }).observe(document.body, { childList: true, subtree: true });
  }
  window.HK = {
    version: "0.6.0",
    // replaced by the build
    init,
    // preferences
    theme,
    accent,
    textSize,
    density,
    // shell
    openDrawer,
    closeDrawer,
    setChatOpen,
    expandSheet,
    collapseSheet,
    openDetail,
    closeDetail,
    scrollChatToEnd,
    // components
    initTabs,
    initMenus,
    openDialog,
    openPalette,
    shortcuts,
    toast,
    announce,
    copy: copyText
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
