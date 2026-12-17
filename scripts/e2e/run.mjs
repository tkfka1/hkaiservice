// Browser checks (Playwright + Chromium) against a static server on BASE_URL (default http://localhost:4173).
// Usage: node scripts/e2e/run.mjs [suite ...]   suites: shell edge sheet themes workbench quiet ios (default: all)
// Screenshots go to SHOTS_DIR (default ./screenshots, git-ignored).
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { BASE, SHOTS } from "./lib.mjs";

const ALL = ["shell", "edge", "sheet", "themes", "workbench", "quiet", "ios"];
const wanted = process.argv.slice(2);
const suites = wanted.length ? wanted : ALL;
for (const s of suites) if (!ALL.includes(s)) { console.error(`unknown suite "${s}" (one of: ${ALL.join(", ")})`); process.exit(2); }

mkdirSync(SHOTS, { recursive: true });
const b = await chromium.launch();
let total = 0;
let failed = 0;
for (const name of suites) {
  const results = [];
  const ok = (cond, msg) => results.push([!!cond, msg]);
  const { default: run } = await import(`./${name}.mjs`);
  try {
    await run({ b, ok, BASE, SHOTS });
  } catch (err) {
    results.push([false, `suite crashed: ${err?.message ?? err}`]);
  }
  const bad = results.filter(([pass]) => !pass).length;
  total += results.length;
  failed += bad;
  console.log(`\n${name}: ${results.length - bad}/${results.length}`);
  for (const [pass, msg] of results) if (!pass || process.env.VERBOSE) console.log(`  ${pass ? "✓" : "✗"} ${msg}`);
}
await b.close();
console.log(failed ? `\n${failed} of ${total} browser checks failed.` : `\nAll ${total} browser checks passed.`);
process.exit(failed ? 1 : 0);
