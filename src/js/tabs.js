// Tabs: WAI-ARIA APG pattern with automatic activation.
import { $$ } from "./util.js";

export function initTabs(root = document) {
  $$("[data-hk-tabs]", root).forEach((tabs) => {
    const list = tabs.querySelector('[role="tablist"]');
    if (!list || list.dataset.hkReady) return;
    list.dataset.hkReady = "1";
    const tabEls = $$('[role="tab"]', list);
    const select = (tab, focus) => {
      tabEls.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    list.addEventListener("click", (e) => { const t = e.target.closest('[role="tab"]'); if (t) select(t); });
    list.addEventListener("keydown", (e) => {
      const i = tabEls.indexOf(document.activeElement);
      if (i < 0) return;
      const rtl = getComputedStyle(list).direction === "rtl";
      const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
      const j = step ? (i + step + tabEls.length) % tabEls.length : e.key === "Home" ? 0 : e.key === "End" ? tabEls.length - 1 : null;
      if (j === null) return;
      e.preventDefault();
      select(tabEls[j], true);
    });
    select(tabEls.find((t) => t.getAttribute("aria-selected") === "true") || tabEls[0]);
  });
}
