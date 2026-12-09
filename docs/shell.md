# App shell

Every hkaiservice page uses one shell: navigation (left), main (center), AI chat (right). This file is the contract. Start from `examples/starter.html` instead of writing the shell by hand.

## Modes

| Mode | Width | Sidebar | Main | Chat |
| --- | --- | --- | --- | --- |
| wide | ≥ 1200px | inline on the canvas, 256px, user can collapse | fluid on the canvas, min 560px | floating white card, 384px column (12px gap), user can close |
| medium | 900–1199px | modal drawer from the left (hamburger) | fluid | floating card, 336px column, user can close |
| compact | < 900px | modal drawer from the left (hamburger) | fills the screen | docked at the bottom: composer always visible, conversation expands upward |

Breakpoints are fixed in CSS (`1200px`, `900px`); they are not tokens because media queries cannot read custom properties. Pane sizes are tokens: `--hk-shell-sidebar-width`, `--hk-shell-chat-width`, `--hk-shell-chat-width-md`, `--hk-shell-header-height`, `--hk-shell-gap`, `--hk-shell-list-width`, `--hk-shell-detail-min`.

The right column is either the assistant chat (this table) or a detail pane for the selected item. See [Detail variant](#detail-variant). A product picks one.

## Required markup

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<link rel="stylesheet" href="dist/hkaiservice.css">
<script src="dist/hk.js" defer></script>

<div class="hk-shell" data-hk-shell>
  <a class="hk-skip-link" href="#main">본문으로 건너뛰기</a>

  <div class="hk-sidebar" id="hk-sidebar" data-hk-drawer-label="메뉴">
    <div class="hk-sidebar__header">
      <a class="hk-sidebar__brand" href="/"><span class="hk-sidebar__mark" aria-hidden="true">hk</span>서비스 이름</a>
      <button class="hk-btn hk-btn--icon" type="button" data-hk-action="nav-close" aria-label="메뉴 닫기">…</button>
    </div>
    <nav class="hk-sidebar__body" aria-label="주 메뉴"> <ul class="hk-nav">…</ul> </nav>
    <div class="hk-sidebar__footer">…</div>
  </div>
  <div class="hk-scrim" aria-hidden="true"></div>

  <main class="hk-main" id="main">
    <header class="hk-main__header">
      <button class="hk-btn hk-btn--icon" type="button" data-hk-action="nav-toggle" aria-controls="hk-sidebar"
              aria-expanded="true" data-hk-label-open="메뉴 접기" data-hk-label-closed="메뉴 열기" aria-label="메뉴">…</button>
      <span class="hk-main__title"><a class="hk-main__crumb" href="/projects">상위 화면</a>현재 화면</span>
      <div class="hk-main__actions">
        <button class="hk-btn hk-btn--icon" type="button" data-hk-action="chat-toggle" aria-controls="hk-chat"
                aria-expanded="true" data-hk-label-open="채팅 닫기" data-hk-label-closed="채팅 열기" aria-label="채팅">…</button>
      </div>
    </header>
    <div class="hk-main__body">
      <div class="hk-content"> page content </div>
    </div>
  </main>

  <aside class="hk-chat" id="hk-chat" aria-labelledby="chat-title">
    <div class="hk-chat__header">
      <h2 class="hk-chat__title" id="chat-title">AI 어시스턴트</h2>
      <button class="hk-btn hk-btn--icon" type="button" data-hk-action="sheet-toggle" aria-controls="chat-log"
              aria-expanded="false" data-hk-label-open="대화 접기" data-hk-label-closed="대화 펼치기" aria-label="대화 펼치기">…</button>
      <button class="hk-btn hk-btn--icon" type="button" data-hk-action="chat-toggle" aria-controls="hk-chat" aria-label="채팅 닫기">…</button>
    </div>
    <div class="hk-chat__log" id="chat-log" role="log" aria-label="대화 내용" data-hk-chat-log tabindex="0"> messages </div>
    <button class="hk-btn hk-btn--sm hk-chat__jump" type="button" data-hk-action="chat-jump" hidden>최신 메시지로</button>
    <div class="hk-chat__footer"> <form class="hk-composer">…</form> </div>
  </aside>
</div>
```

Rules:

- DOM order stays sidebar → main → chat (or detail). Do not reorder with CSS or `tabindex`.
- One `.hk-shell` per page; one each of `.hk-sidebar`, `.hk-main` and `.hk-chat` (`.hk-detail` instead of `.hk-chat` in the detail variant).
- The sidebar holds navigation and account controls only. Page content lives in `.hk-content`. Assistant UI lives in `.hk-chat`.
- Put `<dialog class="hk-dialog">` elements after `.hk-shell`, as direct children of `<body>`. Menus (`.hk-menu[popover]`) sit next to their trigger button.
- Use `.hk-content--full` for wide tools (tables, canvases) that need the whole main width.
- Mode-specific buttons are shown and hidden by the shell CSS: `nav-close` only in drawer modes, `sheet-toggle` only in compact, `chat-toggle` only outside compact. Always include all of them.
- Do not add a top navbar, a footer, a floating chat button, or a second chat panel.

## State and behavior (hk.js)

`hk.js` sets attributes on `.hk-shell`. Style against them if needed, but never set them by hand; call the API instead.

| Attribute | Meaning | Set by |
| --- | --- | --- |
| `data-sidebar="collapsed"` | wide: sidebar hidden | `nav-toggle`, saved in `localStorage` (`hk:sidebar`) |
| `data-chat="closed"` | wide/medium: chat pane hidden | `chat-toggle`, saved (`hk:chat`) |
| `data-drawer="open"` | medium/compact: drawer open | `nav-toggle`, `HK.openDrawer()` |
| `data-sheet="expanded"` | compact: conversation expanded | `sheet-toggle`, `HK.expandSheet()` |
| `data-detail="open"` or `"full"` | detail variant: detail pane shown | `HK.openDetail()`, `HK.closeDetail()`, `detail-back`, `detail-close` |

Drawer (medium and compact):

- Opening sets `role="dialog"` and `aria-modal="true"` on `.hk-sidebar`, makes main and chat `inert`, locks page scroll, and moves focus to the current nav item.
- Tab cycles inside the drawer. Esc, the scrim, the close button, or following a nav link closes it. Focus returns to the hamburger.
- Resizing to wide closes the drawer.

Compact chat:

- Peek state shows a slim header and a one-row composer (about 110px). The page stays interactive; the sheet is not modal.
- When a field in the page (input, textarea, select) has focus, the docked chat hides so the keyboard leaves room for the form; it returns on blur.
- Expanding: tap the chat header or the chevron, drag the header up, focus the composer, send a message, or call `HK.expandSheet()`. The expanded sheet covers everything below the main header.
- The expanded sheet is modal: `.hk-chat` gets `role="dialog"` and `aria-modal="true"`, `.hk-main` becomes `inert`, and a scrim covers the page header.
- Collapsing: tap the header or the chevron again, drag the header down, tap the scrim above the sheet, or press Esc inside the chat.
- The shell is `--hk-viewport-full` tall: `100dvh`, or in an iOS home-screen app `100dvh` plus the top safe-area inset (the status bar's height when the page runs under it with `black-translucent`, 0 with `default`). An app that sizes its own full-height containers should use `var(--hk-viewport-height, var(--hk-viewport-full))` too.
- When the on-screen keyboard opens and the browser does not resize the layout (iOS Safari), `hk.js` sets `--hk-viewport-height` from `visualViewport` so the composer stays above the keyboard. The keyboard is measured against `--hk-viewport-full`, so it is also noticed in a home-screen app.
- Bottom padding respects `env(safe-area-inset-bottom)`.

Chat log:

- `role="log"` announces new messages politely. While a reply streams, set `aria-busy="true"` on that `.hk-msg` and call `HK.announce()` once at start and end, never per token.
- The log follows new content only while the reader is within 80px of the bottom. Set `data-hk-follow="120"` (pixels) on the log to change the threshold. Otherwise the "최신 메시지로" button appears.

## Detail variant

Use it when the right column shows the selected item (an agent's conversation, a ticket, a document) instead of an assistant. The shell becomes sidebar | list | detail. The list is `.hk-main` and the user can resize it. Do not put `.hk-chat` in the same page: a product chooses chat or detail for the right column. Working example: `examples/workbench.html`.

```html
<div class="hk-shell" data-hk-shell data-hk-right="detail">
  <div class="hk-sidebar" id="hk-sidebar">…</div>
  <div class="hk-scrim" aria-hidden="true"></div>
  <main class="hk-main" id="main">… list or board …</main>

  <section class="hk-detail" aria-labelledby="detail-title">
    <div class="hk-detail__resize"></div>
    <header class="hk-detail__header">
      <button class="hk-btn hk-btn--icon" type="button" data-hk-action="detail-back" aria-label="목록으로"><svg class="hk-icon" aria-hidden="true"><use href="#i-arrow-left"/></svg></button>
      <div class="hk-detail__heading">
        <h2 class="hk-detail__title" id="detail-title">결제 모듈 리팩터링</h2>
        <p class="hk-detail__meta"><span class="hk-dot" data-status="running" aria-hidden="true"></span>실행 중 · claude-sonnet-5 · 맥북</p>
      </div>
      <div class="hk-detail__actions">
        <button class="hk-btn hk-btn--icon hk-btn--sm" type="button" aria-label="터미널" data-hk-tooltip><svg class="hk-icon" aria-hidden="true"><use href="#i-terminal"/></svg></button>
        <button class="hk-btn hk-btn--icon hk-btn--sm" type="button" data-hk-action="detail-close" aria-label="닫기"><svg class="hk-icon" aria-hidden="true"><use href="#i-x"/></svg></button>
      </div>
    </header>
    <div class="hk-detail__body" id="detail-log" role="log" aria-label="대화 내용" data-hk-chat-log tabindex="0">…</div>
    <div class="hk-detail__footer"><form class="hk-composer">…</form></div>
  </section>
</div>
```

Parts:

- `.hk-detail`: a white card with a 1px edge and the raised shadow, in the right column. Add `<html data-density="compact">` for dense tools ([theming.md](theming.md)).
- `__header`, `__heading`, `__title`, `__meta`: header row. The title is one line with an ellipsis. `__meta` is one caption line for status, model and location. `__actions` holds small icon buttons.
- `__body`: the scrolling area. It stacks its children 16px apart. For a conversation, add `role="log"` and `data-hk-chat-log` so it follows new output like the chat log ([chat.md](components/chat.md)).
- `__footer`: fixed below the body, for a composer or a form. It pads for the bottom safe area.
- `__resize`: the drag handle on the left edge. Write it as an empty `<div>`.

State:

- No `data-detail`: `.hk-main` fills the space and `.hk-detail` is hidden.
- `data-detail="open"`: list | detail. The list width is `--hk-list-width` (set by the user) or `--hk-shell-list-width` (480px, 420px in compact density). The detail is at least `--hk-shell-detail-min` (360px).
- `data-detail="full"`: only the detail shows. The list and the resize handle are hidden.
- `HK.openDetail()` sets `open`. `HK.openDetail({ full: true })` sets `full`. `HK.closeDetail()` removes the attribute. All three do nothing when the page has no `[data-hk-shell]`. They do not move focus. When you open the detail, focus its composer or another control. When you close it, return focus to the list item.
- The app decides what the detail shows. `hk.js` only sets the layout state.

| Mode | `open` | `full` |
| --- | --- | --- |
| wide (≥ 1200px) | sidebar \| list \| detail | sidebar \| detail |
| medium (900–1199px) | list (at most 45% of the viewport width, at least 256px) \| detail. The sidebar is a drawer. | detail only |
| compact (< 900px) | detail fills the screen with no margin or radius; the list is hidden; `detail-back` is visible | same as `open` |

Always include the `detail-back` button. The CSS shows it only below 900px, where the detail replaces the list. On a phone the app opens the detail from a tap on a list item, and the back button returns to the list.

Resize handle (`.hk-detail__resize`):

- `hk.js` gives it `role="separator"`, `aria-orientation="vertical"`, `tabindex="0"`, `aria-valuemin`, a live `aria-valuenow` (the list width in px) and, if you set none, `aria-label="목록 너비 조절"`. Set your own `aria-label` to change the text.
- Drag it to resize the list. The list is at least 280px wide and leaves the detail its minimum width.
- With the handle focused, ArrowLeft and ArrowRight change the list width by 16px, or 64px with Shift. Home sets the minimum width. End sets the maximum.
- Double-click resets to the default width.
- The width is saved in `localStorage` as `hk:list-width` (px) after a drag or key press, and applied to `--hk-list-width` on `.hk-shell` when the page loads. A reset clears it.
- The handle is only shown for `data-detail="open"`, and never on touch screens (`pointer: coarse`).

Closing:

- A click on `data-hk-action="detail-back"` or `"detail-close"` dispatches a cancelable `hk:detail-close` event (it bubbles, so listen on `document`). If nobody calls `preventDefault()`, `hk.js` calls `HK.closeDetail()`.
- When the open item is part of your router state, handle the event yourself: call `preventDefault()` and navigate. Your route then sets `data-detail` again.
- Esc does nothing by itself. Add it with `HK.shortcuts.add` ([palette.md](components/palette.md)).

```js
document.addEventListener("hk:detail-close", (e) => { e.preventDefault(); router.push("/agents"); });
openCard.addEventListener("click", () => { HK.openDetail(); composerInput.focus(); });
```

## Using hk.js with React, Vue and other SPAs

`hk.js` needs no framework adapter.

- `HK.init()` is re-entrant. Global listeners attach once, and each element is set up once (it is marked with `data-hk-ready`). Calling it again is safe.
- A `MutationObserver` on `<body>` watches for added nodes and runs the setup on the next animation frame. Shell, chat log, composer, tabs, menus, palettes, `<kbd data-hk-mod>` and the pickers are picked up without extra calls. Dialogs, tooltips and copy buttons use delegated listeners and work for markup added at any time.
- Setup is deferred by one frame. When you need an element wired at once, call `HK.init()` right after rendering it.
- If a route replaces the shell, the next scan finds the new `[data-hk-shell]` and `[data-hk-chat-log]`.
- The app may own `data-detail`. Render it from your state (`data-detail={selectedId ? "open" : undefined}`) and handle `hk:detail-close` with `preventDefault()` so `hk.js` and your state do not both change it.
- Do not set `data-drawer` yourself. Open and close the drawer with `HK.openDrawer()` and `HK.closeDrawer()`: they also set `role="dialog"`, `aria-modal`, `inert`, scroll lock and focus. The same goes for `data-sidebar`, `data-chat` and `data-sheet`. Leave these attributes out of your template so a re-render does not reset them.
- `HK.shortcuts.add` returns a function that removes the shortcut. Call it when your component unmounts, or the shortcut stays registered and runs twice after a remount.

## JavaScript API

```js
HK.openDrawer(); HK.closeDrawer();
HK.setChatOpen(true | false);       // compact: expands/collapses the sheet
HK.expandSheet(); HK.collapseSheet();
HK.scrollChatToEnd();
HK.openDetail(); HK.openDetail({ full: true }); HK.closeDetail();   // detail variant
HK.announce("답변을 완료했습니다");   // polite live region
HK.toast("변경 사항을 저장했습니다.");
HK.openDialog(dialogEl);             // showModal() and focus, for dialogs you open from code
HK.theme.set("dark" | "light" | null); HK.theme.get();   // light/dark mode
HK.accent.set("green" | null); HK.accent.get();          // accent theme, see docs/theming.md
HK.textSize.set("sm" | "md" | "lg" | null); HK.textSize.get();   // text size, see docs/theming.md
HK.density.set("compact" | "comfortable" | null); HK.density.get();   // density, see docs/theming.md
HK.shortcuts.add({ key: "/", label: "목록 검색", run() { search.focus(); } });   // returns a remove function
HK.shortcuts.show(); HK.shortcuts.list();   // see docs/components/palette.md
HK.openPalette(); HK.openPalette(dialogEl); // open the command palette
HK.copy("text");                     // Promise<boolean>: clipboard with a fallback for plain HTTP
HK.initTabs(root);                   // wires tabs now; the observer does it on the next frame anyway
HK.initMenus(root);                  // wires .hk-menu[popover] now
HK.init();                           // runs on DOMContentLoaded; safe to call again after rendering
```

## Testing checklist

- 1440, 1024 and 390px wide; light and dark; keyboard only.
- Drawer: focus moves in, Tab stays inside, Esc closes, focus returns.
- Compact: composer reachable with the keyboard open; nothing hidden behind the home indicator.
- No horizontal page scroll at any width. `npm run test:e2e` covers these.
