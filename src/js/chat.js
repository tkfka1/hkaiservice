// Chat log auto-follow and the composer (Enter to send, IME-safe, touch keyboards add lines).
import { $$, mq } from "./util.js";
import { state } from "./state.js";

let jumpBtn = null;
let following = true;
const nearBottom = () => Number(state.log?.dataset.hkFollow) || 80;

export function scrollChatToEnd(smooth = false) {
  const log = state.log;
  if (!log) return;
  const behavior = smooth && !mq("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto";
  log.scrollTo({ top: log.scrollHeight, behavior });
  following = true;
  if (jumpBtn) jumpBtn.hidden = true;
}

/** Follow new output while the reader is near the bottom; otherwise show the "jump to latest" button. */
export function initChatLog() {
  if (state.log && !document.contains(state.log)) state.log = null;
  const log = document.querySelector("[data-hk-chat-log]");
  if (!log || log.dataset.hkReady) return;
  log.dataset.hkReady = "1";
  state.log = log;
  jumpBtn = document.querySelector('[data-hk-action="chat-jump"]');
  const pin = () => { if (following) log.scrollTop = log.scrollHeight; };

  log.addEventListener("scroll", () => {
    following = log.scrollHeight - log.scrollTop - log.clientHeight < nearBottom();
    if (following && jumpBtn) jumpBtn.hidden = true;
  }, { passive: true });
  new MutationObserver(() => {
    if (following) pin();
    else if (jumpBtn) jumpBtn.hidden = false;
  }).observe(log, { childList: true, subtree: true, characterData: true });

  if ("ResizeObserver" in window) {
    // Stay pinned when the log itself shrinks or grows (taller composer, prompts below it).
    new ResizeObserver(pin).observe(log);
    const footer = document.querySelector(".hk-chat__footer");
    if (footer) {
      new ResizeObserver(([entry]) => {
        const h = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
        log.parentElement.style.setProperty("--_composer-h", `${Math.round(h)}px`);
      }).observe(footer);
    }
  }
  scrollChatToEnd();
}

const supportsFieldSizing = CSS.supports?.("field-sizing", "content");
function autosize(ta) {
  if (supportsFieldSizing) return;
  ta.style.height = "auto";
  ta.style.height = `${ta.scrollHeight}px`;
}

export function initComposers() {
  $$("[data-hk-composer-input]").forEach((ta) => {
    if (ta.dataset.hkReady) return;
    ta.dataset.hkReady = "1";
    // On touch keyboards Enter adds a line and the send button sends (data-hk-enter="send" opts out).
    const touchNewline = () => ta.dataset.hkEnter === "newline" || (ta.dataset.hkEnter !== "send" && mq("(pointer: coarse)").matches);
    if (!ta.hasAttribute("enterkeyhint")) ta.setAttribute("enterkeyhint", touchNewline() ? "enter" : "send");
    autosize(ta);
    ta.addEventListener("input", () => autosize(ta));
    ta.addEventListener("keydown", (e) => {
      // Korean IME: Enter that confirms a syllable must not send (isComposing / keyCode 229).
      if (e.key !== "Enter" || e.shiftKey || e.isComposing || e.keyCode === 229) return;
      if (touchNewline() && !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      ta.form?.requestSubmit();
    });
    // The padding around the field is part of the target: a tap anywhere in the box focuses it.
    ta.closest(".hk-composer")?.addEventListener("pointerdown", (e) => {
      if (e.target === ta || e.target.closest("button, a, input, select, [role=button]")) return;
      e.preventDefault();
      ta.focus();
    });
    ta.form?.addEventListener("reset", () => requestAnimationFrame(() => autosize(ta)));
  });
}
