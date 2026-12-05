// Mobile chat sheet gestures: tap/drag header, focus, tap outside, chevron, sticky hover.
import { chromium, devices } from "playwright";
const BASE = process.env.BASE_URL || "http://localhost:4173";
const b = await chromium.launch();
const ctx = await b.newContext({ ...devices["iPhone 13"], locale: "ko-KR" });
const p = await ctx.newPage(); const errs=[]; p.on("pageerror",e=>errs.push(e.message));
await p.goto(`${BASE}/index.html`); await p.waitForFunction(()=>window.HK);
const sheet = () => p.evaluate(()=>document.querySelector(".hk-shell").dataset.sheet||"peek");
const r=[]; const ok=(c,m)=>r.push(`${c?"✓":"✗"} ${m}`);
await p.tap(".hk-chat__title"); await p.waitForTimeout(250); ok(await sheet()==="expanded","tap title expands");
const box = await p.locator(".hk-chat").boundingBox(); ok(box.y < 90, `expanded sheet top near main header (y=${Math.round(box.y)})`);
const logH = await p.evaluate(()=>document.querySelector(".hk-chat__log").clientHeight); ok(logH > 300, `log height ${logH}`);
ok(await p.evaluate(()=>{const l=document.querySelector(".hk-chat__log");return l.scrollHeight-l.scrollTop-l.clientHeight<2}), "scrolled to latest");
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('[data-hk-action="sheet-toggle"] .hk-icon')).transform!=="none"), "chevron flipped");
ok(await p.evaluate(()=>document.querySelector(".hk-main").inert && document.querySelector(".hk-chat").getAttribute("aria-modal")==="true"), "expanded sheet is modal (main inert)");
await p.touchscreen.tap(200, 30); await p.waitForTimeout(250); ok(await sheet()==="peek","tap on scrim above collapses");
ok(await p.evaluate(()=>!document.querySelector(".hk-main").inert && document.querySelector(".hk-shell").dataset.drawer!=="open"), "collapse restores main and the tap did not open the drawer");
// drag up on header
const hb = await p.locator(".hk-chat__header").boundingBox();
const drag = async (dy) => { const x=hb.x+60, y=hb.y+20; await p.dispatchEvent(".hk-chat__header","pointerdown",{clientX:x,clientY:y,pointerId:1,isPrimary:true,bubbles:true});
  await p.dispatchEvent(".hk-chat__header","pointermove",{clientX:x,clientY:y+dy,pointerId:1,bubbles:true});
  await p.dispatchEvent(".hk-chat__header","pointerup",{clientX:x,clientY:y+dy,pointerId:1,bubbles:true}); await p.waitForTimeout(250); };
await drag(-80); ok(await sheet()==="expanded","drag up expands");
await drag(120); ok(await sheet()==="peek","drag down collapses");
await p.tap("#composer-input"); await p.waitForTimeout(250); ok(await sheet()==="expanded","focusing composer expands");
await p.tap('[data-hk-action="sheet-toggle"]'); await p.waitForTimeout(250); ok(await sheet()==="peek","chevron collapses");
const bg = await p.evaluate(()=>getComputedStyle(document.querySelector('[data-hk-action="sheet-toggle"]')).backgroundColor);
ok(bg==="rgba(0, 0, 0, 0)", `no sticky hover after tap (${bg})`);
await p.tap(".hk-chat__title"); await p.waitForTimeout(250);
await p.fill("#composer-input","질문"); await p.tap("[data-demo-send]"); await p.waitForTimeout(3500);
ok(await sheet()==="expanded","stays expanded after send");
// Ghost click: tapping the collapsed header must not hit content that appears under the finger.
await p.tap('[data-hk-action="sheet-toggle"]'); await p.waitForTimeout(250);
const before = await p.locator(".hk-msg--user").count();
await p.tap(".hk-chat__title"); await p.waitForTimeout(400);
ok(await p.locator(".hk-msg--user").count() === before, "tapping the header does not send a suggestion underneath");
// Peek is compact; editing a page field hides the docked chat.
await p.tap('[data-hk-action="sheet-toggle"]'); await p.waitForTimeout(250);
const peekH = (await p.locator(".hk-chat").boundingBox()).height;
ok(peekH <= 125, `peek sheet is at most 125px (${Math.round(peekH)})`);
await p.goto(`${BASE}/examples/settings.html`); await p.waitForFunction(()=>window.HK);
await p.tap("#ws-name"); await p.waitForTimeout(200);
ok(!(await p.locator(".hk-chat").isVisible()), "focusing a page field hides the docked chat");
await p.evaluate(()=>document.activeElement.blur()); await p.waitForTimeout(200);
ok(await p.locator(".hk-chat").isVisible(), "blurring brings the chat back");
// Dialog on phones is a bottom sheet.
await p.goto(`${BASE}/index.html`); await p.waitForFunction(()=>window.HK);
await p.evaluate(()=>HK.openDialog(document.getElementById("delete-dialog"))); await p.waitForTimeout(400);
const db = await p.locator("#delete-dialog").boundingBox();
ok(Math.abs(db.y + db.height - 664) < 2 && Math.round(db.width) === 390, `confirm dialog is a bottom sheet (bottom ${Math.round(db.y+db.height)})`);
ok(errs.length===0, "no errors "+errs.join("|"));
console.log(r.join("\n")); await b.close();
const failed = r.filter((l) => l.startsWith("✗")).length;
console.log(failed ? `\n${failed} sheet check(s) failed.` : "\nAll sheet checks passed.");
process.exit(failed ? 1 : 0);
