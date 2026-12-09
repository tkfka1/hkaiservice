// End-to-end checks of the app shell in a real browser (Playwright + Chromium).

/** @param {import("./lib.mjs").Suite} t */
export default async function shell(t) {
  const { b, ok, BASE, SHOTS } = t;
  const browser = b;
  const check = ok;
  async function page(path, viewport, opts = {}) {
    const ctx = await browser.newContext({ viewport, locale: "ko-KR", hasTouch: !!opts.touch, isMobile: !!opts.touch, colorScheme: opts.dark ? "dark" : "light" });
    const p = await ctx.newPage();
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
    await p.goto(`${BASE}/${path}`, { waitUntil: "load" });
    await p.waitForFunction(() => window.HK);
    return { p, ctx, errors };
  }
  const box = (p, sel) => p.locator(sel).first().boundingBox();
  const visible = (p, sel) => p.locator(sel).first().evaluate((el) => {
    const s = getComputedStyle(el); const r = el.getBoundingClientRect();
    return s.display !== "none" && s.visibility !== "hidden" && r.width > 0 && r.right > 0 && r.left < innerWidth;
  });
  const noHScroll = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);

  // ---------- Wide: three panes ----------
  {
    const { p, ctx, errors } = await page("index.html", { width: 1440, height: 900 });
    const [s, m, c] = [await box(p, ".hk-sidebar"), await box(p, ".hk-main"), await box(p, ".hk-chat")];
    check(s && m && c && s.x < m.x && m.x < c.x, "wide: sidebar | main | chat order");
    check(Math.round(s.width) === 256 && Math.round(c.width) === 372, `wide: sidebar 256px, chat 384px column incl. 12px gap (got ${s.width}, ${c.width})`);
    check(m.width >= 560, `wide: main ≥ 560px (${m.width})`);
    check(await noHScroll(p), "wide: no horizontal scroll");
    check(!(await visible(p, '[data-hk-action="nav-close"]')) && !(await visible(p, '[data-hk-action="sheet-toggle"]')), "wide: drawer close and sheet toggle hidden");
    check(await visible(p, "[data-demo-send]") && (await p.locator("[data-demo-send]").evaluate((b) => getComputedStyle(b).backgroundColor)) !== "rgba(0, 0, 0, 0)", "wide: send button has a filled background");
    await p.screenshot({ path: `${SHOTS}/wide-light.png` });
    await p.click('.hk-main [data-hk-action="nav-toggle"]');
    check(!(await visible(p, ".hk-sidebar")), "wide: nav toggle collapses sidebar");
    check((await p.getAttribute('.hk-main [data-hk-action="nav-toggle"]', "aria-expanded")) === "false", "wide: nav toggle aria-expanded=false");
    await p.click('.hk-main [data-hk-action="nav-toggle"]');
    check(await visible(p, ".hk-sidebar"), "wide: nav toggle restores sidebar");
    await p.click('.hk-main [data-hk-action="chat-toggle"]');
    check(!(await visible(p, ".hk-chat")), "wide: chat toggle closes chat");
    await p.reload(); await p.waitForFunction(() => window.HK);
    check(!(await visible(p, ".hk-chat")), "wide: closed chat persists after reload");
    await p.click('.hk-main [data-hk-action="chat-toggle"]');
    check(await visible(p, ".hk-chat"), "wide: chat reopens");
    check(await p.evaluate(() => document.activeElement?.matches("[data-hk-composer-input]")), "wide: reopening chat focuses composer");
    // Tabs keyboard
    await p.focus("#tab-summary"); await p.keyboard.press("ArrowRight");
    check(await p.evaluate(() => document.activeElement.id === "tab-docs" && !document.getElementById("panel-docs").hidden), "tabs: ArrowRight selects next tab");
    await p.keyboard.press("End");
    check(await p.evaluate(() => document.activeElement.id === "tab-history"), "tabs: End selects last tab");
    // Chat streaming
    await p.fill("#composer-input", "테스트 질문입니다");
    await p.press("#composer-input", "Enter");
    check(await p.locator(".hk-msg--user .hk-msg__body", { hasText: "테스트 질문입니다" }).count() === 1, "chat: Enter sends the message");
    await p.waitForSelector('.hk-msg--assistant[aria-busy="true"]');
    check((await p.getAttribute("[data-demo-send]", "aria-label")) === "응답 멈추기", "chat: send becomes stop while streaming");
    await p.waitForFunction(() => !document.querySelector('.hk-msg[aria-busy="true"]'), null, { timeout: 10000 });
    check((await p.getAttribute("[data-demo-send]", "aria-label")) === "보내기", "chat: stop returns to send after completion");
    await p.fill("#composer-input", "줄1");
    await p.press("#composer-input", "Shift+Enter");
    check((await p.inputValue("#composer-input")).includes("\n"), "chat: Shift+Enter inserts a newline");
    // Dialog
    await p.click('[popovertarget="project-menu"]');
    check(await p.locator("#project-menu").evaluate((el) => el.matches(":popover-open")), "menu: opens as popover");
    await p.waitForTimeout(100);
    check(await p.evaluate(() => document.activeElement?.classList.contains("hk-menu__item")), "menu: focus moves to first item");
    await p.keyboard.press("Escape");
    check(!(await p.locator("#project-menu").evaluate((el) => el.matches(":popover-open"))), "menu: Escape closes");
    await p.click('[popovertarget="project-menu"]');
    await p.click('[data-hk-dialog-open="delete-dialog"]');
    check(await p.locator("#delete-dialog").evaluate((d) => d.open), "dialog: opens modal");
    await p.keyboard.press("Escape");
    check(!(await p.locator("#delete-dialog").evaluate((d) => d.open)), "dialog: Escape closes");
    check(errors.length === 0, `wide: no console errors ${errors.join(" | ")}`);
    await ctx.close();
  }

  // ---------- Wide dark ----------
  {
    const { p, ctx } = await page("index.html", { width: 1440, height: 900 }, { dark: true });
    const bg = await p.evaluate(() => getComputedStyle(document.querySelector(".hk-main")).backgroundColor);
    check(!/255, 255, 255|oklch\(1 /.test(bg), `dark: main is not white (${bg})`);
    await p.screenshot({ path: `${SHOTS}/wide-dark.png` });
    await ctx.close();
  }

  // ---------- Medium: drawer + main | chat ----------
  {
    const { p, ctx, errors } = await page("index.html", { width: 1024, height: 768 });
    check(!(await visible(p, ".hk-sidebar")), "medium: sidebar hidden by default");
    check(!(await visible(p, '[data-hk-action="sheet-toggle"]')), "medium: sheet toggle hidden");
    const [m, c] = [await box(p, ".hk-main"), await box(p, ".hk-chat")];
    check(m.x < c.x && Math.round(c.width) === 324, `medium: main | chat, chat 336px column incl. gap (${c.width})`);
    await p.screenshot({ path: `${SHOTS}/medium.png` });
    const toggle = '.hk-main [data-hk-action="nav-toggle"]';
    await p.click(toggle);
    await p.waitForTimeout(350);
    check(await visible(p, ".hk-sidebar"), "medium: hamburger opens drawer");
    check((await p.getAttribute(".hk-sidebar", "role")) === "dialog" && (await p.getAttribute(".hk-sidebar", "aria-modal")) === "true", "medium: drawer is a modal dialog");
    check(await p.evaluate(() => document.querySelector(".hk-sidebar").contains(document.activeElement)), "medium: focus moves into drawer");
    check(await p.evaluate(() => document.querySelector(".hk-main").inert), "medium: main is inert while drawer is open");
    await p.screenshot({ path: `${SHOTS}/medium-drawer.png` });
    await p.keyboard.press("Escape");
    await p.waitForTimeout(350);
    check(!(await visible(p, ".hk-sidebar")), "medium: Escape closes drawer");
    check(await p.evaluate((s) => document.activeElement === document.querySelector(s), toggle), "medium: focus returns to hamburger");
    await p.click(toggle); await p.waitForTimeout(350);
    await p.mouse.click(1000, 400);
    await p.waitForTimeout(350);
    check(!(await visible(p, ".hk-sidebar")), "medium: scrim click closes drawer");
    check(await noHScroll(p), "medium: no horizontal scroll");
    check(errors.length === 0, `medium: no console errors ${errors.join(" | ")}`);
    await ctx.close();
  }

  // ---------- Compact: hamburger, main, chat at bottom ----------
  {
    const vp = { width: 390, height: 844 };
    const { p, ctx, errors } = await page("index.html", vp, { touch: true });
    const [m, c] = [await box(p, ".hk-main"), await box(p, ".hk-chat")];
    check(c.y > m.y && Math.abs(c.y + c.height - vp.height) < 2, "compact: chat docked at the bottom");
    check(Math.round(c.width) === vp.width && Math.round(m.width) === vp.width, "compact: main and chat are full width");
    check(!(await visible(p, ".hk-chat__log")), "compact: conversation collapsed (peek) by default");
    check(await visible(p, ".hk-composer"), "compact: composer visible");
    check(await visible(p, "[data-demo-send]"), "compact: send button visible");
    check(!(await visible(p, '[data-hk-action="chat-toggle"]')), "compact: chat close/toggle buttons hidden");
    check(!(await visible(p, ".hk-sidebar")), "compact: sidebar hidden");
    check(await visible(p, '.hk-main [data-hk-action="nav-toggle"]'), "compact: hamburger visible");
    const hb = await box(p, '.hk-main [data-hk-action="nav-toggle"]');
    check(hb.x < 20 && hb.y < 20 && hb.width >= 44 && hb.height >= 44, `compact: hamburger top-left with 44px target (${hb.width}x${hb.height})`);
    check(await noHScroll(p), "compact: no horizontal scroll");
    check(c.height < vp.height * 0.3, `compact: peek chat uses < 30% of height (${Math.round(c.height)}px)`);
    await p.screenshot({ path: `${SHOTS}/compact-peek.png` });
    const small = await p.evaluate(() => [...document.querySelectorAll("button, a, input, select, textarea")]
      .filter((el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && s.visibility !== "hidden" && !el.closest(".hk-sidebar, .hk-prose, .hk-sources, .hk-list, .hk-table") && (r.height < 44 || r.width < 44) && el.matches(".hk-btn, .hk-chip, .hk-input, .hk-nav__item"); })
      .map((el) => el.getAttribute("aria-label") || el.textContent.trim().slice(0, 20)));
    check(small.length === 0, `compact: interactive controls ≥ 44px ${small.join(", ")}`);
    await p.click('[data-hk-action="sheet-toggle"]');
    check(await visible(p, ".hk-chat__log"), "compact: sheet toggle expands conversation");
    const c2 = await box(p, ".hk-chat");
    check(c2.y <= 80 && c2.y + c2.height >= vp.height - 2, `compact: expanded sheet fills the screen below the main header (top ${Math.round(c2.y)}px)`);
    await p.screenshot({ path: `${SHOTS}/compact-expanded.png` });
    await p.focus("#composer-input");
    await p.keyboard.press("Escape");
    check(!(await visible(p, ".hk-chat__log")), "compact: Escape collapses sheet");
    await p.tap('.hk-main [data-hk-action="nav-toggle"]');
    await p.waitForTimeout(350);
    check(await visible(p, ".hk-sidebar"), "compact: hamburger opens drawer");
    const sb = await box(p, ".hk-sidebar");
    check(sb.x === 0 && sb.width <= vp.width * 0.86, "compact: drawer slides from the left, ≤ 85vw");
    await p.screenshot({ path: `${SHOTS}/compact-drawer.png` });
    await p.tap('.hk-sidebar [data-hk-action="nav-close"]');
    await p.waitForTimeout(350);
    check(!(await visible(p, ".hk-sidebar")), "compact: close button closes drawer");
    await p.fill("#composer-input", "모바일 질문");
    await p.tap("[data-demo-send]");
    check(await visible(p, ".hk-chat__log"), "compact: sending expands the conversation");
    check(errors.length === 0, `compact: no console errors ${errors.join(" | ")}`);
    await ctx.close();
  }

  // ---------- Compact: full screen height and the keyboard in an iOS home-screen app ----------
  {
    const { p, ctx, errors } = await page("index.html", { width: 393, height: 852 }, { touch: true });
    // The shell fills --hk-viewport-full (100lvh in an iOS home-screen app; here a stand-in value).
    await p.evaluate(() => document.documentElement.style.setProperty("--hk-viewport-full", "800px"));
    check(Math.round((await box(p, ".hk-shell")).height) === 800, "compact: the shell is --hk-viewport-full tall");
    // iOS home-screen app with the keyboard open: innerHeight shrinks with the visible area, the full
    // height does not. hk.js must still notice the keyboard and size the shell to the visible area.
    await p.evaluate(() => {
      document.documentElement.style.setProperty("--hk-viewport-full", "852px");
      Object.defineProperty(window, "innerHeight", { configurable: true, get: () => 512 });
      Object.defineProperty(window.visualViewport, "height", { configurable: true, get: () => 512 });
      window.visualViewport.dispatchEvent(new Event("resize"));
    });
    await p.waitForTimeout(100);
    const kb = await p.evaluate(() => ({ h: Math.round(document.querySelector(".hk-shell").getBoundingClientRect().height), v: document.querySelector(".hk-shell").style.getPropertyValue("--hk-viewport-height") }));
    check(kb.h === 512 && kb.v === "512px", `compact: keyboard noticed against the full height in a home-screen app (shell ${kb.h}px, ${kb.v || "no --hk-viewport-height"})`);
    await p.evaluate(() => {
      Object.defineProperty(window, "innerHeight", { configurable: true, get: () => 852 });
      Object.defineProperty(window.visualViewport, "height", { configurable: true, get: () => 852 });
      window.visualViewport.dispatchEvent(new Event("resize"));
    });
    await p.waitForTimeout(100);
    check(Math.round((await box(p, ".hk-shell")).height) === 852, "compact: the shell is full height again when the keyboard closes");
    check(errors.length === 0, `compact keyboard: no console errors ${errors.join(" | ")}`);
    await ctx.close();
  }

  // ---------- Other pages render without errors and without horizontal scroll ----------
  for (const path of ["examples/components.html", "examples/settings.html", "examples/starter.html", "examples/workbench.html"]) {
    for (const [name, vp, touch] of [["wide", { width: 1440, height: 900 }, false], ["compact", { width: 390, height: 844 }, true]]) {
      const { p, ctx, errors } = await page(path, vp, { touch });
      check(await noHScroll(p), `${path} ${name}: no horizontal scroll`);
    check(await p.evaluate(() => document.documentElement.scrollHeight <= innerHeight), `${path} ${name}: page is one screen tall`);
      check(errors.length === 0, `${path} ${name}: no console errors ${errors.join(" | ")}`);
      await p.screenshot({ path: `${SHOTS}/${path.split("/").pop().replace(".html", "")}-${name}.png`, fullPage: false });
      await ctx.close();
    }
  }
}
