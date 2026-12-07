# Pattern: workbench

A dense screen for tools that manage many live objects: AI agents, jobs, tickets. The user scans a board of cards, opens one, and works in a detail pane beside it. Working example: `examples/workbench.html` (wiring in `examples/workbench.js`).

## When to use

Use it when:

- Many objects are on screen at once and their state changes while the user watches.
- The user needs to see the state of all of them, then act on one.
- The work on one object is a conversation, a log or a form that stays open next to the list.

Don't use it for a service with one assistant and a few pages. Use the standard shell with chat ([page.md](page.md), [ai-chat.md](ai-chat.md)). Don't use it for a plain collection of documents. Use [list-detail.md](list-detail.md) with a list page and a detail page.

## Page anatomy

Set `<html data-density="compact">` and `data-hk-right="detail"` on `.hk-shell`. The right column is the detail pane. There is no `.hk-chat`.

```html
<html lang="ko" data-density="compact">
…
<div class="hk-shell" data-hk-shell data-hk-right="detail">
  <div class="hk-sidebar">…</div>
  <main class="hk-main">…</main>
  <section class="hk-detail">…</section>
</div>
<dialog class="hk-palette" data-hk-palette aria-label="에이전트 찾기">…</dialog>
```

From top to bottom, left to right:

1. Sidebar: navigation (내 그룹, 워크스페이스, 새 에이전트, 사용량, 호스트, 설정). In the footer, a connection line (`.hk-dot[data-status="success"]` with 「실시간 연결됨」) and the theme toggle.
2. Main header: the title, a palette button with the shortcut hint (`.hk-kbd-hint`, `data-hk-action="palette-open"`) and one primary button (「새 에이전트」).
3. Page header on `.hk-content--full`: the `<h1>` and a one-line count (「호스트 2개 · 에이전트 6개」).
4. Status filter row: `.hk-chips.hk-chips--scroll` with a chip per status and its count.
5. `.hk-toolbar`: search, host and provider selects, and a 「선택」 button.
6. `.hk-board` of `.hk-board__col` columns (groups). Each column holds `.hk-card--object` cards. See [object-card.md](../components/object-card.md).
7. `.hk-detail`: header (back, title and status line, icon actions, a more menu, close), body (the conversation: messages, `.hk-steps`, `.hk-approval`, `.hk-queue`) and footer (the composer with its send-mode status). See [chat.md](../components/chat.md) and [shell.md](../shell.md#detail-variant).
8. The command palette dialog after `.hk-shell` ([palette.md](../components/palette.md)).

The app wires the rest. A click on a card's open button (or a palette option) marks that card `aria-current="true"`, fills the detail from your data and calls `HK.openDetail()`:

```js
const open = (id) => {
  document.querySelectorAll(".hk-card--object").forEach((c) => {
    if (c.dataset.agent === id) c.setAttribute("aria-current", "true"); else c.removeAttribute("aria-current");
  });
  detailTitle.textContent = titleOf(id);
  HK.openDetail();
  composerInput.focus({ preventScroll: true });
};
if (!matchMedia("(max-width: 899.98px)").matches) HK.openDetail(); // open at start on wide screens only
HK.shortcuts.add({ key: "/", label: "목록 검색", run: () => search.focus() });
HK.shortcuts.add({ key: "Escape", label: "상세 닫기", run: () => HK.closeDetail() });
```

## Status vocabulary

One set of five statuses, used on every dot, badge, chip and card. Always show the label as text.

| `data-status` | Label | Meaning |
| --- | --- | --- |
| `running` | 실행 중 | Working now |
| `attention` | 확인 필요 | Waiting for the user (a permission, a question) |
| `error` | 오류 | Stopped with a failure |
| `idle` | 대기 | Not working, waiting for input |
| `success` | 완료 | Done, or healthy (the connection line 「실시간 연결됨」) |

Sort or filter so `attention` and `error` are easy to find. A 「확인 필요」 card shows the question or the approval on the card (`.hk-approval--inline`) so the user can answer without opening it.

## Conventions

- Stable card heights. Set `--hk-card-h` on cards whose preview text updates, so the board does not jump. Previews are clamped to two lines.
- Hover affordances also on focus and touch. Use `.hk-reveal` for secondary actions. It shows on hover, on keyboard focus inside the card and always on touch screens. Never hide the only way to do something behind hover.
- Show an error inline, next to the control that failed (a `.hk-error-text` under a field, a `.hk-msg--error` with 「다시 시도」 in the conversation, an `error` card with its reason in the preview). Use `HK.toast` only to confirm something that succeeded and may be out of sight (「메모를 저장했습니다.」). A toast has no action button and disappears. See [feedback.md](../components/feedback.md).
- Shortcuts, all through `HK.shortcuts` so `?` lists them: ⌘K opens the palette, `/` focuses the search, `?` shows the list, Esc closes the detail. Write the modifier as `<kbd data-hk-mod>`. Every shortcut also has a visible control.
- Text in the detail follows the user's density and text size settings ([theming.md](../theming.md)). Do not shrink text for individual components.

## Phone and narrow screens

- Below 900px the detail is a full-screen view. The list is hidden while it is open. The back button (`data-hk-action="detail-back"`) returns to the list. The app opens the detail from a tap, not at load.
- Between 900px and 1199px the sidebar is a drawer, and the list and detail share the width (the list is at most 45% of it).
- Below 640px menus open as a bottom sheet.
- The resize handle and the key hints are hidden on touch screens. Compact density keeps 40px or larger controls there.
- Handle `hk:detail-close` if the open item is part of your URL ([shell.md](../shell.md#detail-variant)).

## Don't

- Don't add `.hk-chat` next to `.hk-detail`. A product chooses chat or detail.
- Don't show status by color alone, or invent a sixth status color.
- Don't put the search field in a panel when it filters a board. Use `.hk-toolbar` on the canvas.
- Don't use a toast for an error the user has to act on.
