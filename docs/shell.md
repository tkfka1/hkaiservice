# App shell

Every hkaiservice page uses one shell: navigation (left), main (center), AI chat (right). This file is the contract. Start from `examples/starter.html` instead of writing the shell by hand.

## Modes

| Mode | Width | Sidebar | Main | Chat |
| --- | --- | --- | --- | --- |
| wide | ≥ 1200px | inline on the canvas, 256px, user can collapse | fluid on the canvas, min 560px | floating white card, 384px column (12px gap), user can close |
| medium | 900–1199px | modal drawer from the left (hamburger) | fluid | floating card, 336px column, user can close |
| compact | < 900px | modal drawer from the left (hamburger) | fills the screen | docked at the bottom: composer always visible, conversation expands upward |

Breakpoints are fixed in CSS (`1200px`, `900px`); they are not tokens because media queries cannot read custom properties. Pane sizes are tokens: `--hk-shell-sidebar-width`, `--hk-shell-chat-width`, `--hk-shell-chat-width-md`, `--hk-shell-header-height`, `--hk-shell-gap`.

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

- DOM order stays sidebar → main → chat. Do not reorder with CSS or `tabindex`.
- One `.hk-shell` per page; one each of `.hk-sidebar`, `.hk-main`, `.hk-chat`.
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
- When the on-screen keyboard opens and the browser does not resize the layout (iOS Safari), `hk.js` sets `--hk-viewport-height` from `visualViewport` so the composer stays above the keyboard.
- Bottom padding respects `env(safe-area-inset-bottom)`.

Chat log:

- `role="log"` announces new messages politely. While a reply streams, set `aria-busy="true"` on that `.hk-msg` and call `HK.announce()` once at start and end, never per token.
- The log follows new content only while the reader is within 48px of the bottom. Otherwise the "최신 메시지로" button appears.

## JavaScript API

```js
HK.openDrawer(); HK.closeDrawer();
HK.setChatOpen(true | false);       // compact: expands/collapses the sheet
HK.expandSheet(); HK.collapseSheet();
HK.scrollChatToEnd();
HK.announce("답변을 완료했습니다");   // polite live region
HK.toast("변경 사항을 저장했습니다.");
HK.theme.set("dark" | "light" | null); HK.theme.get();   // light/dark mode
HK.accent.set("green" | null); HK.accent.get();          // accent theme, see docs/theming.md
HK.initTabs(root);                   // after inserting tabs dynamically
HK.initMenus(root);                  // after inserting .hk-menu[popover] dynamically (e.g. new list rows)
HK.init();                           // runs automatically on DOMContentLoaded; do not call it again
```

## Testing checklist

- 1440, 1024 and 390px wide; light and dark; keyboard only.
- Drawer: focus moves in, Tab stays inside, Esc closes, focus returns.
- Compact: composer reachable with the keyboard open; nothing hidden behind the home indicator.
- No horizontal page scroll at any width. `npm run test:e2e` covers these.
