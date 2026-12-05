// Edge cases found in review: long dialogs, Escape layering, host inert, reflow focus, init twice, OS theme, RTL, reduced motion.
import { chromium } from "playwright";
const BASE = process.env.BASE_URL || "http://localhost:4173";
const b = await chromium.launch(); const r = [];
const ok=(c,m)=>r.push(`${c?"✓":"✗"} ${m}`);
// long dialog scroll
{ const p = await (await b.newContext({viewport:{width:390,height:700}})).newPage();
  await p.goto(`${BASE}/index.html`); await p.waitForFunction(()=>window.HK);
  await p.evaluate(()=>{const d=document.querySelector("#delete-dialog .hk-dialog__body p"); d.textContent="긴 내용 ".repeat(3000); document.getElementById("delete-dialog").showModal();}); await p.waitForTimeout(450);
  const m = await p.evaluate(()=>{const d=document.getElementById("delete-dialog");const body=d.querySelector(".hk-dialog__body");const f=d.querySelector(".hk-dialog__footer").getBoundingClientRect();return {dh:d.getBoundingClientRect().height, bh:body.clientHeight, sh:body.scrollHeight, footerVisible:f.bottom<=innerHeight+1, fb:f.bottom}});
  ok(m.dh<700 && m.bh<m.sh && m.footerVisible, `long dialog scrolls inside body ${JSON.stringify(m)}`); }
// Escape with dialog over drawer; inert preservation; focus on reflow
{ const ctx = await b.newContext({viewport:{width:1024,height:768}}); const p = await ctx.newPage();
  await p.goto(`${BASE}/index.html`); await p.waitForFunction(()=>window.HK);
  await p.evaluate(()=>{document.querySelector(".hk-chat").setAttribute("inert",""); document.documentElement.style.overflow="clip";});
  await p.click('.hk-main [data-hk-action="nav-toggle"]'); await p.waitForTimeout(300);
  await p.evaluate(()=>document.getElementById("delete-dialog").showModal());
  await p.keyboard.press("Escape");
  ok(await p.evaluate(()=>document.querySelector(".hk-shell").dataset.drawer==="open"), "Escape closes only the dialog, drawer stays");
  await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>document.querySelector(".hk-chat").hasAttribute("inert") && document.documentElement.style.overflow==="clip"), "host inert/overflow preserved");
  await p.setViewportSize({width:1440,height:900}); await p.waitForTimeout(200);
  await p.focus(".hk-sidebar .hk-nav__item"); await p.setViewportSize({width:800,height:800}); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>document.activeElement.matches('[data-hk-action="nav-toggle"]')), "focus moves to hamburger on reflow");
  const n = await p.evaluate(()=>{HK.init(); let c=0; document.getElementById("composer").addEventListener("submit",()=>c++); const t=document.getElementById("composer-input"); t.value="x"; t.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true})); return c;});
  ok(n===1, `HK.init idempotent (submits=${n})`); }
// theme aria-pressed follows OS; RTL drawer
{ const ctx = await b.newContext({viewport:{width:1440,height:900}, colorScheme:"light"}); const p = await ctx.newPage();
  await p.goto(`${BASE}/index.html`); await p.waitForFunction(()=>window.HK);
  await p.emulateMedia({colorScheme:"dark"}); await p.waitForTimeout(100);
  ok(await p.getAttribute('[data-hk-action="theme-toggle"]',"aria-pressed")==="true", "theme aria-pressed follows OS change"); }
{ const p = await (await b.newContext({viewport:{width:390,height:800}})).newPage();
  await p.goto(`${BASE}/index.html`); await p.waitForFunction(()=>window.HK);
  await p.evaluate(()=>document.documentElement.dir="rtl"); await p.waitForTimeout(500);
  const x0 = await p.evaluate(()=>document.querySelector(".hk-sidebar").getBoundingClientRect().left);
  ok(x0 >= 390, `RTL drawer hidden off the right edge (left=${x0})`); }
// reduced motion
{ const p = await (await b.newContext({reducedMotion:"reduce"})).newPage();
  await p.goto(`${BASE}/examples/components.html`); await p.waitForFunction(()=>window.HK);
  ok(await p.evaluate(()=>getComputedStyle(document.querySelector(".hk-spinner")).animationName)==="none", "reduced motion: spinner static"); }
console.log(r.join("\n")); await b.close();
const failed = r.filter((l) => l.startsWith("✗")).length;
console.log(failed ? `\n${failed} edge check(s) failed.` : "\nAll edge checks passed.");
process.exit(failed ? 1 : 0);
