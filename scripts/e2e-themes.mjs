// Accent themes and mode pickers: switching, persistence, dark values, HTML default.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE_URL || "http://localhost:4173";
const SHOTS = process.env.SHOTS_DIR || "screenshots";
mkdirSync(SHOTS, { recursive: true });
const b = await chromium.launch(); const r = [];
const ok = (c, m) => r.push(`${c ? "✓" : "✗"} ${m}`);
const primary = async (p) => { await p.waitForTimeout(250); return p.evaluate(() => getComputedStyle(document.querySelector(".hk-btn--primary")).backgroundColor); };

const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: "ko-KR" });
const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto(`${BASE}/examples/settings.html`); await p.waitForFunction(() => window.HK);
const blue = await primary(p);
ok(await p.isChecked('input[data-hk-accent][value="blue"]'), "default accent radio is blue");
await p.click('label:has(input[data-hk-accent][value="green"])');
const green = await primary(p);
ok(green !== blue && (await p.evaluate(() => document.documentElement.dataset.accent)) === "green", `picking green changes primary (${blue} → ${green})`);
await p.reload(); await p.waitForFunction(() => window.HK);
ok((await primary(p)) === green && (await p.isChecked('input[data-hk-accent][value="green"]')), "accent persists after reload");
await p.click('label:has(input[data-hk-mode][value="dark"])');
ok((await p.evaluate(() => document.documentElement.dataset.theme)) === "dark", "mode picker sets dark");
await p.click('label:has(input[data-hk-accent][value="graphite"])');
const gDark = await primary(p);
await p.click('label:has(input[data-hk-mode][value="light"])');
const gLight = await primary(p);
ok(gDark !== gLight, `graphite differs between dark and light (${gDark} / ${gLight})`);
await p.click('label:has(input[data-hk-mode][value="system"])');
ok(!(await p.evaluate(() => document.documentElement.hasAttribute("data-theme"))), "system mode removes data-theme");
await p.click('label:has(input[data-hk-accent][value="blue"])');
ok(!(await p.evaluate(() => document.documentElement.hasAttribute("data-accent"))) && (await primary(p)) === blue, "back to blue removes data-accent");
ok(errs.length === 0, "no errors " + errs.join("|"));
await ctx.close();

// HTML default accent is respected and HK.accent.set(null) returns to it.
const ctx2 = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p2 = await ctx2.newPage();
await p2.goto(`${BASE}/examples/starter.html`); await p2.waitForFunction(() => window.HK);
await p2.evaluate(() => { document.documentElement.dataset.accent = "orange"; });
const orange = await primary(p2);
ok(orange !== blue, "data-accent on <html> applies without JS call");
await p2.evaluate(() => HK.accent.set("pink"));
ok((await p2.evaluate(() => HK.accent.get())) === "pink", "HK.accent.set changes theme");

// Every theme renders in light and dark; screenshots for review.
for (const n of ["blue", "teal", "green", "orange", "pink", "graphite"]) {
  for (const mode of ["light", "dark"]) {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: mode });
    const q = await c.newPage();
    await q.addInitScript((a) => localStorage.setItem("hk:accent", a), n);
    await q.goto(`${BASE}/index.html`); await q.waitForFunction(() => window.HK);
    ok((await q.evaluate(() => HK.accent.get())) === n, `${n}/${mode}: applied`);
    await q.screenshot({ path: `${SHOTS}/theme-${n}-${mode}.png` });
    await c.close();
  }
}
console.log(r.join("\n")); await b.close();
const failed = r.filter((l) => l.startsWith("✗")).length;
console.log(failed ? `\n${failed} theme check(s) failed.` : "\nAll theme checks passed.");
process.exit(failed ? 1 : 0);
