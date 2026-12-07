// Copy buttons: <button data-hk-copy> copies the nearest code block or message,
// data-hk-copy="text" copies that text, data-hk-copy-target="#id" copies an element.
import { announce } from "./announce.js";

/** Clipboard write with a fallback for plain HTTP or a denied permission. */
export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back */ }
  const ta = Object.assign(document.createElement("textarea"), { value: text });
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;opacity:0;inset:0";
  document.body.append(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  ta.remove();
  return ok;
}

const timers = new WeakMap();

export async function onCopyClick(btn) {
  const sel = btn.dataset.hkCopyTarget;
  const source = sel
    ? document.querySelector(sel)
    : btn.closest(".hk-code")?.querySelector("pre") ?? btn.closest(".hk-msg")?.querySelector(".hk-msg__body");
  const text = btn.dataset.hkCopy || source?.innerText || "";
  const ok = text ? await copyText(text) : false;
  btn.dataset.state = ok ? "ok" : "fail";
  announce(ok ? "복사했습니다" : "복사하지 못했습니다");
  clearTimeout(timers.get(btn));
  timers.set(btn, setTimeout(() => delete btn.dataset.state, 1400));
}
