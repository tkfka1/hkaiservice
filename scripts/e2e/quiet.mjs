// Quiet-UI rules: hit targets (24px wide / 44px touch), status shapes, undo toast, URL-synced tabs,
// empty states with an action, reduced motion.

const PAGES = ["index.html", "examples/components.html", "examples/settings.html", "examples/workbench.html", "examples/starter.html"];

/** Interactive elements smaller than `min` px in either direction. Stretched or focus-only targets are exempt. */
const smallTargets = (min) => {
  const sel = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=tab],[role=button],[tabindex="0"]';
  const out = [];
  for (const e of document.querySelectorAll(sel)) {
    if (e.closest("[hidden],dialog:not([open])")) continue;
    // Exempt: stretched or expanded by ::after, focus-only, and the drag handle (arrow keys and double-click are the alternatives).
    if (e.matches(".hk-card__open,.hk-cite,.hk-skip-link,.hk-detail__resize")) continue;
    if (e.matches("a") && getComputedStyle(e).display === "inline") continue; // links inside a sentence
    let r = e.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (e.matches("input[type=radio],input[type=checkbox]") && e.closest("label")) r = e.closest("label").getBoundingClientRect();
    if (e.matches(".hk-composer__input")) r = e.closest(".hk-composer").getBoundingClientRect(); // a tap anywhere in the box focuses it
    if (Math.min(r.width, r.height) < min - 0.5) out.push(`${e.tagName}.${String(e.className).split(" ")[0]} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  return out;
};

/** @param {import("./lib.mjs").Suite} t */
export default async function quiet(t) {
  const { b, ok, BASE } = t;

  // Hit targets: 24px with a mouse, 44px on touch.
  for (const [name, opts, min] of [["wide", { viewport: { width: 1440, height: 900 } }, 24], ["phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, 44]]) {
    const c = await b.newContext(opts);
    for (const pg of PAGES) {
      const p = await c.newPage();
      await p.goto(`${BASE}/${pg}`); await p.waitForFunction(() => window.HK); await p.waitForTimeout(150);
      const bad = await p.evaluate(smallTargets, min);
      ok(!bad.length, `${pg} ${name}: every target is at least ${min}px ${bad.slice(0, 3).join(", ")}`);
      await p.close();
    }
    await c.close();
  }

  // Status reads without color: five statuses, five different shapes.
  { const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
    await p.goto(`${BASE}/examples/components.html`); await p.waitForFunction(() => window.HK);
    const shapes = await p.evaluate(() => ["idle", "running", "success", "attention", "error"].map((st) => {
      const d = document.createElement("span"); d.className = "hk-dot"; d.dataset.status = st; document.body.append(d);
      const c = getComputedStyle(d);
      const k = [c.clipPath, c.outlineStyle, c.backgroundColor === "rgba(0, 0, 0, 0)" ? "hollow" : "fill"].join("|");
      d.remove(); return k;
    }));
    ok(new Set(shapes).size === 5, `five statuses have five distinct dot shapes (${new Set(shapes).size})`);
    const badge = await p.evaluate(() => ["attention", "error", "success"].map((st) => {
      const e = document.createElement("span"); e.className = "hk-badge"; e.dataset.status = st; e.textContent = "x"; document.body.append(e);
      const c = getComputedStyle(e, "::before"); const k = c.clipPath; e.remove(); return k;
    }));
    ok(badge[0] !== "none" && badge[1] !== "none" && badge[0] !== badge[1] && badge[2] === "none", "status badges draw triangle, diamond and circle");
    await p.close(); }

  // Undo: archive applies at once, the toast restores it.
  { const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
    await p.goto(`${BASE}/examples/workbench.html`); await p.waitForFunction(() => window.HK); await p.waitForTimeout(250);
    const cards = () => p.locator(".hk-card--object:visible").count();
    const before = await cards();
    await p.click(".hk-card__open >> nth=0"); await p.click('[aria-label="더 보기"]'); await p.click("[data-demo-archive]");
    ok((await cards()) === before - 1, "archiving applies at once");
    ok((await p.locator(".hk-toast__action").count()) === 1 && (await p.locator("button.hk-toast__action").innerText()) === "실행 취소", "toast offers 실행 취소");
    await p.click(".hk-toast__action");
    ok((await cards()) === before && (await p.locator(".hk-toast").count()) === 0, "undo restores the card and closes the toast");
    await p.close(); }

  // Tabs keep their state in the address.
  { const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
    await p.goto(`${BASE}/index.html`); await p.waitForFunction(() => window.HK);
    await p.click("[role=tab]:nth-of-type(2)");
    ok(new URL(p.url()).searchParams.get("tab") === "tab-docs", "selecting a tab writes ?tab=");
    await p.reload(); await p.waitForFunction(() => window.HK);
    ok((await p.locator("[role=tab][aria-selected=true]").innerText()) === "문서", "reload returns to the same tab");
    await p.click("[role=tab]:nth-of-type(1)");
    ok(!new URL(p.url()).searchParams.has("tab"), "the first tab leaves the address clean");
    await p.goto(`${BASE}/index.html?tab=nope`); await p.waitForFunction(() => window.HK);
    ok((await p.locator("[role=tab][aria-selected=true]").count()) === 1, "an unknown ?tab= falls back to the default tab");
    await p.close(); }

  // No dead ends: every empty state on every page has an action; no description sentence.
  { const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
    for (const pg of PAGES) {
      const p = await c.newPage(); await p.goto(`${BASE}/${pg}`); await p.waitForFunction(() => window.HK);
      const bad = await p.evaluate(() => [...document.querySelectorAll(".hk-empty")].filter((e) => !e.querySelector("button, a") || e.querySelector(".hk-empty__desc")).length);
      ok(bad === 0, `${pg}: empty states have an action and no description`);
      await p.close();
    }
    await c.close(); }

  // Reduced motion: no animation or transition runs on core controls.
  { const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })).newPage();
    await p.goto(`${BASE}/examples/workbench.html`); await p.waitForFunction(() => window.HK);
    const moving = await p.evaluate(() => [...document.querySelectorAll(".hk-dot, .hk-spinner, .hk-typing > span")].filter((e) => getComputedStyle(e).animationName !== "none").length);
    ok(moving === 0, `no looping animation under prefers-reduced-motion (${moving})`);
    const all = await p.evaluate(() => [...document.querySelectorAll(".hk-btn, .hk-card, .hk-input")].filter((e) => /\ball\b/.test(getComputedStyle(e).transitionProperty)).length);
    ok(all === 0, "no transition: all");
    await p.close(); }
}
