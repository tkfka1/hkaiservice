// iPhone (WebKit, iPhone 15 Pro profile): no focus zoom, 44px targets, tap highlight, theme-color, sheet, drawer, dialogs.
import { webkit, devices } from "playwright";

/** @param {import("./lib.mjs").Suite} t */
export default async function ios(t) {
  const { ok, BASE } = t;
  let b;
  try { b = await webkit.launch(); } catch (err) { ok(true, `skipped: WebKit not available here (${String(err.message).split("\n")[0]})`); return; }
  const D = devices["iPhone 15 Pro"];
  for (const page of ["index.html", "examples/settings.html", "examples/workbench.html"]) {
    const c = await b.newContext({ ...D, locale: "ko-KR" }); const p = await c.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
    await p.goto(`${BASE}/${page}`); await p.waitForFunction(() => window.HK); await p.waitForTimeout(300);
    const r = await p.evaluate(() => ({
      small: [...document.querySelectorAll("input:not([type=radio]):not([type=checkbox]),textarea,select")].filter((e) => e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 16).length,
      taps: [...document.querySelectorAll("button,a,summary,label.hk-check,label.hk-switch")].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height && getComputedStyle(e).visibility !== "hidden" && (r.height < 44 || r.width < 44) && !e.closest(".hk-prose,.hk-sources,.hk-skip-link,dialog:not([open]),[popover]:not(:popover-open)") && !e.matches(".hk-skip-link,.hk-card__open"); }).map((e) => (e.getAttribute("aria-label") || e.textContent.trim()).slice(0, 12)),
      hscroll: document.documentElement.scrollWidth > innerWidth,
      tap: getComputedStyle(document.querySelector("button")).webkitTapHighlightColor,
      themeColor: document.querySelectorAll('meta[name="theme-color"]').length,
    }));
    ok(r.small === 0, `${page}: fields are ≥16px (no focus zoom)`);
    ok(r.taps.length === 0, `${page}: tap targets ≥44px ${r.taps.join(", ")}`);
    ok(!r.hscroll, `${page}: no horizontal scroll`);
    ok(r.tap === "rgba(0, 0, 0, 0)", `${page}: no tap highlight flash`);
    ok(r.themeColor === 2, `${page}: theme-color for light and dark`);
    if (page === "index.html") {
      await p.tap('.hk-main [data-hk-action="nav-toggle"]'); await p.waitForTimeout(400);
      ok(await p.evaluate(() => document.querySelector(".hk-shell").dataset.drawer === "open"), "iOS: hamburger opens the drawer");
      await p.tap(".hk-scrim", { position: { x: 360, y: 400 } }); await p.waitForTimeout(400);
      await p.tap(".hk-chat__title"); await p.waitForTimeout(300);
      ok(await p.evaluate(() => document.querySelector(".hk-shell").dataset.sheet === "expanded"), "iOS: tapping the chat header expands the sheet");
      await p.tap("#composer-input"); await p.locator("#composer-input").fill("한글 입력"); await p.locator("#composer-input").press("Enter");
      ok((await p.inputValue("#composer-input")).includes("\n"), "iOS: Return adds a line in the composer");
      await p.tap("[data-demo-send]"); await p.waitForTimeout(500);
      ok(await p.locator(".hk-msg--user", { hasText: "한글 입력" }).count() === 1, "iOS: send button sends");
      await p.evaluate(() => HK.collapseSheet());
      await p.evaluate(() => HK.openDialog(document.getElementById("delete-dialog"))); await p.waitForTimeout(400);
      const d = await p.locator("#delete-dialog").boundingBox();
      ok(Math.abs(d.y + d.height - D.viewport.height) < 2, "iOS: confirm dialog is a bottom sheet");
    }
    if (page === "examples/settings.html") {
      await p.tap("#ws-name"); await p.waitForTimeout(250);
      ok(!(await p.locator(".hk-chat").isVisible()), "iOS: editing a page field hides the docked chat");
    }
    ok(!errs.length, `${page}: no errors ${errs.join("|")}`);
    await c.close();
  }
  // The page is exactly one screen tall on every iPhone size and orientation (panes scroll, the page never does).
  for (const d of ["iPhone SE", "iPhone 15", "iPhone 15 Pro Max", "iPhone 15 landscape"]) {
    for (const page of ["index.html", "examples/settings.html", "examples/components.html", "examples/workbench.html", "examples/starter.html"]) {
      const c = await b.newContext({ ...devices[d] }); const p = await c.newPage();
      await p.goto(`${BASE}/${page}`); await p.waitForFunction(() => window.HK); await p.waitForTimeout(200);
      const m = await p.evaluate(() => ({ vh: innerHeight, doc: document.documentElement.scrollHeight, bottom: Math.round(document.querySelector(".hk-shell").getBoundingClientRect().bottom) }));
      ok(m.doc <= m.vh && m.bottom === m.vh, `${d} ${page}: fits the screen height (${m.doc}/${m.vh})`);
      await c.close();
    }
  }
  await b.close();
}
