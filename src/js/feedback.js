// Tooltips (a visual duplicate of aria-label, never the only label) and toasts.
import { mq } from "./util.js";

let tip = null;
let tipTimer = 0;

function showTip(el) {
  const text = el.dataset.hkTooltip || el.getAttribute("aria-label");
  if (!text) return;
  tip ??= Object.assign(document.createElement("span"), { className: "hk-tooltip" });
  tip.setAttribute("aria-hidden", "true");
  tip.textContent = text;
  document.body.append(tip);
  const r = el.getBoundingClientRect();
  const w = tip.offsetWidth;
  const h = tip.offsetHeight;
  tip.style.left = `${Math.max(4, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 4))}px`;
  tip.style.top = `${r.bottom + 6 + h > window.innerHeight ? r.top - 6 - h : r.bottom + 6}px`;
}
function hideTip() { clearTimeout(tipTimer); tip?.remove(); }

export function initTooltips() {
  if (!mq("(hover: hover)").matches) return;
  document.addEventListener("pointerover", (e) => {
    const el = e.target.closest("[data-hk-tooltip]");
    if (!el) return;
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => showTip(el), 400);
  });
  document.addEventListener("pointerout", (e) => { if (e.target.closest("[data-hk-tooltip]")) hideTip(); });
  document.addEventListener("focusin", (e) => {
    const el = e.target.closest?.("[data-hk-tooltip]");
    if (el?.matches(":focus-visible")) showTip(el);
  });
  document.addEventListener("focusout", hideTip);
  window.addEventListener("scroll", hideTip, true);
}

let toastRegion = null;

/**
 * Show a toast; returns a function that removes it. Pauses while hovered or focused.
 * `action: { label, onClick }` adds one text button (「실행 취소」) that runs onClick and closes the toast.
 */
export function toast(message, { duration = 5000, closeLabel = "닫기", action } = {}) {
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
  const remove = () => { clearTimeout(timer); el.remove(); };
  el.append(text);
  if (action) {
    const act = Object.assign(document.createElement("button"), { type: "button", className: "hk-toast__action", textContent: action.label });
    act.addEventListener("click", () => { remove(); action.onClick?.(); });
    el.append(act);
  }
  el.append(close);
  toastRegion.append(el);

  const arm = () => { timer = setTimeout(remove, duration); };
  close.addEventListener("click", remove);
  el.addEventListener("pointerenter", () => clearTimeout(timer));
  el.addEventListener("pointerleave", arm);
  el.addEventListener("focusin", () => clearTimeout(timer));
  el.addEventListener("focusout", arm);
  arm();
  return remove;
}
