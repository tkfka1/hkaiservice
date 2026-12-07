// Menus on the native Popover API: placement under the invoker (flips, follows scroll; a CSS bottom
// sheet on phones), arrow keys, radio and checkbox items.
import { $$, mq } from "./util.js";

const GAP = 8;
const ROOM = 8;

function place(menu, invoker) {
  if (!invoker || !menu.matches(":popover-open")) return;
  if (mq("(max-width: 639.98px)").matches) { menu.removeAttribute("style"); return; }
  const r = invoker.getBoundingClientRect();
  const spaceBelow = window.innerHeight - r.bottom - GAP - ROOM;
  const spaceAbove = r.top - GAP - ROOM;
  const below = spaceBelow >= menu.scrollHeight || spaceBelow >= spaceAbove;
  const maxH = Math.max(120, below ? spaceBelow : spaceAbove);
  const h = Math.min(menu.scrollHeight, maxH);
  const w = menu.offsetWidth;
  Object.assign(menu.style, {
    position: "fixed",
    inset: "auto",
    margin: "0",
    left: `${Math.max(ROOM, Math.min(r.right - w, window.innerWidth - w - ROOM))}px`,
    top: `${below ? r.bottom + GAP : Math.max(ROOM, r.top - GAP - h)}px`,
    maxHeight: `${maxH}px`,
    overflowY: "auto",
  });
}

function onItemClick(menu, e) {
  const item = e.target.closest(".hk-menu__item");
  if (!item) return;
  const role = item.getAttribute("role");
  if (role === "menuitemradio") {
    $$('[role="menuitemradio"]', menu)
      .filter((i) => i.dataset.group === item.dataset.group)
      .forEach((i) => i.setAttribute("aria-checked", String(i === item)));
  } else if (role === "menuitemcheckbox") {
    item.setAttribute("aria-checked", String(item.getAttribute("aria-checked") !== "true"));
    return; // checkboxes keep the menu open
  }
  menu.hidePopover();
}

function onMenuKey(menu, e) {
  const items = $$(".hk-menu__item:not(:disabled)", menu);
  const i = items.indexOf(document.activeElement);
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  const next = step ? items[(i + step + items.length) % items.length] : e.key === "Home" ? items[0] : e.key === "End" ? items[items.length - 1] : null;
  if (!next) return;
  e.preventDefault();
  next.focus();
}

export function initMenus(root = document) {
  $$(".hk-menu[popover]", root).forEach((menu) => {
    if (menu.dataset.hkReady) return;
    menu.dataset.hkReady = "1";
    const invoker = () => $$("[popovertarget]").find((b) => b.getAttribute("popovertarget") === menu.id);
    const follow = () => requestAnimationFrame(() => place(menu, invoker()));
    menu.addEventListener("toggle", (e) => {
      const open = e.newState === "open";
      invoker()?.setAttribute("aria-expanded", String(open));
      if (open) {
        place(menu, invoker());
        (menu.querySelector('.hk-menu__item[aria-checked="true"]') || menu.querySelector(".hk-menu__item"))?.focus();
        window.addEventListener("scroll", follow, true);
        window.addEventListener("resize", follow);
      } else {
        window.removeEventListener("scroll", follow, true);
        window.removeEventListener("resize", follow);
      }
    });
    menu.addEventListener("keydown", (e) => onMenuKey(menu, e));
    menu.addEventListener("click", (e) => onItemClick(menu, e));
  });
}
