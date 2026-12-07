// Workbench example: list | detail shell, compact density, palette, shortcuts, menus, copy, SPA init, text size.
import { devices } from "playwright";

/** @param {import("./lib.mjs").Suite} t */
export default async function workbench(t) {
  const { b, ok, BASE, SHOTS } = t;
  async function page(o) { const c = await b.newContext({ locale: "ko-KR", ...o }); const p = await c.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
    await p.goto(`${BASE}/examples/workbench.html`); await p.waitForFunction(() => window.HK); await p.waitForTimeout(400); return { c, p, errs }; }
  const box = (p, s) => p.locator(s).first().boundingBox();
  const vis = (p, s) => p.locator(s).first().isVisible();
  // tablet
  { const { c, p, errs } = await page({ viewport: { width: 1024, height: 768 } });
    const [m, d] = [await box(p, ".hk-main"), await box(p, ".hk-detail")];
    ok(m && d && m.x < d.x && m.width >= 250 && d.width >= 360, `tablet: list ${Math.round(m?.width)} | detail ${Math.round(d?.width)}`);
    ok(!(await vis(p, ".hk-sidebar")), "tablet: sidebar is a drawer");
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "tablet: no horizontal scroll");
    ok(!errs.length, "tablet: no errors " + errs.join("|")); await c.close(); }
  // phone
  { const { c, p, errs } = await page(devices["iPhone 13"]);
    ok(!(await vis(p, ".hk-detail")), "phone: detail closed at start");
    const board = await box(p, ".hk-board");
    ok(board.width <= 390 && board.x >= 0, `phone: board fits (${Math.round(board.x)}+${Math.round(board.width)})`);
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "phone: no horizontal scroll");
    const chipRow = await p.evaluate(() => { const r = document.querySelector(".hk-chips--scroll"); return [r.scrollWidth, r.clientWidth, getComputedStyle(r).flexWrap]; });
    ok(chipRow[2] === "nowrap", `phone: status chips stay on one scrollable row ${chipRow}`);
    const small = await p.evaluate(() => [...document.querySelectorAll(".hk-main button, .hk-main a, .hk-main select, .hk-main input")].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height < 40 && !e.closest(".hk-card__open, .hk-tag"); }).map((e) => (e.getAttribute("aria-label") || e.textContent.trim()).slice(0, 14) + ":" + Math.round(e.getBoundingClientRect().height)));
    ok(small.length === 0, "phone: list controls ≥ 40px " + small.join(", "));
    await p.tap('[data-agent="a1"] .hk-card__open'); await p.waitForTimeout(400);
    const d = await box(p, ".hk-detail");
    ok(d && Math.round(d.width) === 390 && d.y <= 1 && Math.abs(d.y + d.height - 664) < 2, `phone: detail is full screen (${d && [d.x, d.y, d.width, d.height].map(Math.round)})`);
    ok(!(await vis(p, ".hk-main")), "phone: list hidden while detail open");
    ok(await vis(p, '[data-hk-action="detail-back"]'), "phone: back button visible");
    const comp = await box(p, ".hk-composer");
    ok(comp && comp.y + comp.height <= 664, `phone: composer on screen (bottom ${Math.round(comp.y + comp.height)})`);
    await p.tap('[popovertarget="detail-menu"]'); await p.waitForTimeout(300);
    const mb = await box(p, "#detail-menu");
    ok(mb && mb.x <= 9 && Math.round(mb.width) >= 370 && mb.y + mb.height >= 640, `phone: menu is a bottom sheet (${mb && [mb.x, mb.y, mb.width, mb.height].map(Math.round)})`);
    await p.keyboard.press("Escape"); await p.waitForTimeout(200);
    await p.tap('[data-hk-action="detail-back"]'); await p.waitForTimeout(300);
    ok(await vis(p, ".hk-main") && !(await vis(p, ".hk-detail")), "phone: back returns to the list");
    // touch: Enter adds a newline in the composer
    await p.tap('[data-agent="a1"] .hk-card__open'); await p.waitForTimeout(300);
    await p.locator("#wb-composer").fill("줄1"); await p.locator("#wb-composer").press("Enter");
    ok((await p.inputValue("#wb-composer")).includes("\n"), "phone: Enter adds a newline on touch");
    ok(!errs.length, "phone: no errors " + errs.join("|")); await c.close(); }
  // desktop behaviours
  { const { c, p, errs } = await page({ viewport: { width: 1440, height: 900 } });
    const [m, d] = [await box(p, ".hk-main"), await box(p, ".hk-detail")];
    ok(Math.round(m.width) === 420, `wide: compact list width 420px (${Math.round(m.width)})`);
    const h = await box(p, ".hk-detail__resize");
    await p.mouse.move(h.x + 4, h.y + 300); await p.mouse.down(); await p.mouse.move(h.x + 104, h.y + 300, { steps: 5 }); await p.mouse.up();
    const m2 = await box(p, ".hk-main");
    ok(Math.abs(m2.width - m.width - 100) < 3, `wide: drag resizes the list (+${Math.round(m2.width - m.width)})`);
    await p.reload(); await p.waitForFunction(() => window.HK); await p.waitForTimeout(300);
    ok(Math.abs((await box(p, ".hk-main")).width - m2.width) < 2, "wide: list width persists");
    await p.focus(".hk-detail__resize"); await p.keyboard.press("ArrowLeft");
    ok(Math.abs((await box(p, ".hk-main")).width - (m2.width - 16)) < 2, "wide: ArrowLeft narrows the list by 16px");
    await p.dblclick(".hk-detail__resize"); await p.waitForTimeout(100);
    ok(Math.round((await box(p, ".hk-main")).width) === 420, "wide: double-click resets the width");
    await p.click("h1"); await p.keyboard.press("Control+k"); await p.waitForTimeout(200);
    ok(await p.locator(".hk-palette").evaluate((d) => d.open), "⌘K opens the palette");
    await p.keyboard.type("데이터"); await p.waitForTimeout(100);
    ok((await p.locator('.hk-palette [role="option"]:not([hidden])').count()) === 1, "palette filters as you type");
    await p.keyboard.press("Enter"); await p.waitForTimeout(200);
    await p.keyboard.press("Control+k"); await p.waitForTimeout(200); await p.mouse.click(20, 880); await p.waitForTimeout(150);
    ok(!(await p.locator(".hk-palette").evaluate((d) => d.open)), "clicking the backdrop closes the palette");
    ok(!(await p.locator(".hk-palette").evaluate((d) => d.open)) && (await p.textContent("#detail-title")) === "데이터 마이그레이션", "Enter opens the picked item and closes the palette");
    await p.click("h1"); await p.keyboard.press("/");
  ok(await p.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.borderTopColor === getComputedStyle(document.documentElement).getPropertyValue("--hk-color-border-focus").trim() || s.boxShadow.includes("inset"); }), "toolbar search shows the focus border");
  ok(await p.evaluate(() => document.activeElement.id === "wb-search"), "/ focuses the search");
    await p.keyboard.press("Escape"); await p.click("h1"); await p.keyboard.press("?"); await p.waitForTimeout(200);
    ok(await p.locator("#hk-shortcuts").evaluate((d) => d.open) && (await p.locator("#hk-shortcuts dd").count()) >= 3, "? lists the shortcuts");
    await p.keyboard.press("Escape"); await p.waitForTimeout(100);
    ok(await vis(p, ".hk-detail"), "Esc in the shortcut dialog does not also close the detail");
    await p.click('[popovertarget="send-mode"]'); await p.click('#send-mode [role="menuitemradio"]:nth-of-type(2)');
    ok((await p.getAttribute('#send-mode [role="menuitemradio"]:nth-of-type(2)', "aria-checked")) === "true", "menuitemradio selection updates aria-checked");
    await c.grantPermissions?.(["clipboard-read", "clipboard-write"]);
    await p.click('.hk-code [data-hk-copy]'); await p.waitForTimeout(100);
    ok((await p.getAttribute('.hk-code [data-hk-copy]', "data-state")) === "ok", "copy button reports success");
    await p.click("h1"); await p.keyboard.press("Escape"); await p.waitForTimeout(100);
    ok(!(await vis(p, ".hk-detail")), "Esc closes the detail");
    ok(!errs.length, "wide: no errors " + errs.join("|")); await c.close(); }
  // SPA: markup added later initialises itself
  { const { c, p } = await page({ viewport: { width: 1440, height: 900 } });
    await p.evaluate(() => { const d = document.createElement("div"); d.innerHTML = '<button popovertarget="late" id="late-btn">x</button><div class="hk-menu" id="late" popover role="menu"><button class="hk-menu__item" role="menuitem">a</button></div>'; document.body.append(d); });
    await p.waitForTimeout(100);
    ok((await p.getAttribute("#late", "data-hk-ready")) === "1", "menus added after load are initialised automatically");
    await c.close(); }
  // density + text size
  { const { c, p } = await page({ viewport: { width: 1440, height: 900 } });
    const fs = () => p.evaluate(() => parseFloat(getComputedStyle(document.querySelector(".hk-card__quote")).fontSize));
    const a = await fs(); await p.evaluate(() => HK.textSize.set("lg")); const b2 = await fs();
    ok(b2 > a * 1.05, `text size lg scales text (${a} → ${b2})`);
    await p.evaluate(() => { HK.textSize.set("md"); HK.density.set("comfortable"); }); const c2 = await fs();
    ok(c2 > a, `comfortable density is larger than compact (${a} → ${c2})`);
    await p.evaluate(() => HK.density.set(null)); ok((await p.evaluate(() => HK.density.get())) === "compact", "density.set(null) returns to the HTML default");
    await c.close(); }
}
