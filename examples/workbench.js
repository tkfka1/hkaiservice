/* Demo only: wiring for examples/workbench.html. A real app renders cards and the detail from its own data.
   Shows the hkaiservice calls an app makes: HK.openDetail/closeDetail, HK.shortcuts.add, hk:detail-close. */
(() => {
  "use strict";
  function init() {
    const titleOf = (id) => document.querySelector(`[data-agent="${id}"] .hk-card__open`)?.textContent ?? "";
    const open = (id) => {
      document.querySelectorAll(".hk-card--object").forEach((c) => c.toggleAttribute("aria-current", c.dataset.agent === id));
      document.querySelectorAll(".hk-card--object[aria-current]").forEach((c) => c.setAttribute("aria-current", "true"));
      const t = titleOf(id);
      if (t) document.getElementById("detail-title").textContent = t;
      HK.openDetail();
      document.getElementById("wb-composer").focus({ preventScroll: true });
    };
    // Cards: the title button opens the detail (its hit area covers the card).
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".hk-card__open");
      if (btn) open(btn.closest("[data-agent]").dataset.agent);
      const opt = e.target.closest('.hk-palette [role="option"]');
      if (opt) open(opt.dataset.agent);
      const chip = e.target.closest('.hk-chip[aria-pressed]');
      if (chip) chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
    });
    // Archive: apply at once, offer undo (no confirm dialog for something that can be restored).
    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-demo-archive]")) return;
      const card = document.querySelector(".hk-card--object[aria-current]");
      if (!card) return;
      card.hidden = true;
      card.removeAttribute("aria-current");
      HK.closeDetail();
      HK.toast("보관했습니다", { duration: 8000, action: { label: "실행 취소", onClick: () => { card.hidden = false; } } });
    });
    // The detail starts open on wide screens, closed on phones (where it is a full-screen view).
    if (!matchMedia("(max-width: 899.98px)").matches) HK.openDetail();
    // Keyboard: / focuses the search, Esc closes the detail.
    HK.shortcuts.add({ key: "/", label: "목록 검색", run: () => document.getElementById("wb-search").focus() });
    HK.shortcuts.add({ key: "Escape", label: "상세 닫기", run: () => HK.closeDetail() });
    document.querySelector(".hk-composer").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); HK.toast("데모는 보내지 않음"); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
