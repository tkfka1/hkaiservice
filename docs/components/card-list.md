# Panel, card and list

A panel is the white container for one section of a page. A card is one item in a collection, or one key number. A list shows rows of the same kind with a title, metadata and an optional action.

## Use when / Don't use when

Pages sit on a gray canvas. Choose by what you are showing:

| Component | Use for | Where it lives |
| --- | --- | --- |
| `.hk-panel` | One page section: a form, a list, a table, an empty state. It has a heading. | Directly on the canvas, one per section, stacked with 16px between them. |
| `.hk-card` | A row of key numbers (at most four), or a collection of similar objects the user opens (projects, templates). | On the canvas, in a `.hk-grid`. |
| `.hk-list` | People, files and findings, read as rows from top to bottom. | Inside a panel. |

Don't use when:

- The rows have several comparable columns. Use a table ([table.md](table.md)).
- You show a status or count. Use a badge ([feedback.md](feedback.md)).
- The content interrupts the user. Use a banner or dialog ([feedback.md](feedback.md), [overlays.md](overlays.md)).
- You want a frame around something inside a panel. Never nest panels or cards. Use spacing.
- You want a card for each row of data. Use a list or table; cards are for objects the user opens.
- You put a list, table or form directly on the canvas. Wrap it in a panel.

## Markup

Source: `index.html` and `examples/components.html`.

A panel with a list (`index.html`):

```html
<section class="hk-panel" aria-labelledby="findings-title">
  <div class="hk-panel__header">
    <h2 class="hk-panel__title" id="findings-title">주요 발견</h2>
    <button class="hk-btn hk-btn--ghost hk-btn--sm" type="button">전체 보기</button>
  </div>
  <ul class="hk-list">
    <li class="hk-list__item">
      <div class="hk-list__main">
        <span class="hk-list__title">하드웨어 매출 감소는 단일 고객 계약 종료 때문입니다</span>
        <span class="hk-list__meta">근거: 3분기 IR 자료 12쪽, 영업 보고서 4쪽</span>
      </div>
      <span class="hk-badge hk-badge--accent">신뢰도 높음</span>
    </li>
    <li class="hk-list__item">
      <div class="hk-list__main">
        <span class="hk-list__title">모바일 이탈률 수치가 문서마다 다릅니다 (4.1% / 4.8%)</span>
        <span class="hk-list__meta">확인 필요: 마케팅 대시보드와 재무 보고서</span>
      </div>
      <span class="hk-badge hk-badge--warning">확인 필요</span>
    </li>
  </ul>
</section>
```

A list with leading icons and avatars (`index.html`, `examples/components.html`):

```html
<ul class="hk-list">
  <li class="hk-list__item">
    <span class="hk-avatar" aria-hidden="true">이</span>
    <div class="hk-list__main"><span class="hk-list__title">이서준</span><span class="hk-list__meta">편집자 · seojun@company.com</span></div>
    <button class="hk-btn hk-btn--icon" type="button" aria-label="이서준 더 보기"><svg class="hk-icon" aria-hidden="true"><use href="#i-more"/></svg></button>
  </li>
  <li class="hk-list__item">
    <span class="hk-list__icon"><svg class="hk-icon" aria-hidden="true"><use href="#i-file"/></svg></span>
    <div class="hk-list__main"><span class="hk-list__title">3분기 IR 자료.pdf</span><span class="hk-list__meta">42쪽 · 2026-11-20</span></div>
    <span class="hk-badge hk-badge--success">분석 완료</span>
  </li>
</ul>
```

Key numbers (`index.html`). The cards sit on the canvas, above the panels:

```html
<div class="hk-grid" style="--hk-grid-min: 10rem">
  <div class="hk-card"><p class="hk-card__meta">3분기 매출</p><p class="hk-card__value">1,037억 원</p><p class="hk-text-ui hk-text-success">전 분기보다 3.6% 늘었습니다</p></div>
  <div class="hk-card"><p class="hk-card__meta">목표 달성 사업부</p><p class="hk-card__value">2 / 4</p><p class="hk-text-ui hk-text-muted">클라우드, 광고</p></div>
  <div class="hk-card"><p class="hk-card__meta">확인이 필요한 항목</p><p class="hk-card__value">3건</p><p class="hk-text-ui hk-text-danger">문서 간 수치 불일치 1건</p></div>
</div>
```

A collection of objects (`examples/components.html`), also on the canvas:

```html
<div class="hk-grid">
  <a class="hk-card" href="#">
    <div class="hk-card__header"><span class="hk-card__title">계약서 검토</span><span class="hk-badge hk-badge--success">완료</span></div>
    <p class="hk-card__meta">문서 3개 · 2일 전</p>
  </a>
  <a class="hk-card" href="#">
    <div class="hk-card__header"><span class="hk-card__title">고객 문의 분류</span><span class="hk-badge">진행 중</span></div>
    <p class="hk-card__meta">문서 12개 · 5시간 전</p>
  </a>
</div>
```

## Variants and states

Panel:

- `.hk-panel` is a white flex column with 24px padding (20px when `.hk-main` is narrower than 40rem), a 20px radius and 16px between its children. It has no border and no shadow.
- Parts: `__header` (title left, optional action right, at least 36px tall so a `--sm` button fits), `__title` (heading type: 20px, bold), `__desc` (muted 15px line that sits 8px under the title; no example page uses it).
- `.hk-panel--flush` removes the inline padding. `__header` and `__desc` keep their 24px (20px narrow). No example page uses it. Don't put a direct-child `.hk-list` or `.hk-table-wrap` in a flush panel: their negative side margins assume the panel padding and would reach past the panel edge.
- A `.hk-panel` inside a `.hk-panel` loses its padding. This is a safety net, not a pattern.
- A panel may also carry `.hk-empty`, as in the history tab of `index.html`.

Card:

- `.hk-card` is a white flex column with 20px padding, a 20px radius and 8px between children. No border and no shadow.
- Parts: `__header` (title left, badge right), `__title` (17px, weight 600), `__meta` (muted 15px), `__value` (26px, bold, tabular figures: the key number), `__footer` (wrapping row of buttons, pushed to the bottom).
- `a.hk-card` makes the whole card a link. On hover it gets the overlay shadow; pressed, it scales to 99%.
- A `.hk-card` inside a `.hk-card` or `.hk-panel` loses its padding and shadow.
- Use `.hk-grid` for card layouts. It fills columns of at least 16rem. Set `--hk-grid-min: 10rem` for a row of key numbers.

List:

- `.hk-list` has no divider and no border. Standalone it is a white block with a 20px radius and 8px padding. Directly inside a `.hk-panel` it becomes transparent, drops its padding and pulls 12px past the panel padding on each side, so the row text lines up with the panel title and the hover fill reaches past the text.
- Rows are `.hk-list__item` (at least 52px tall, 12px padding, 16px between children, 12px radius) with `__main`, `__title` and `__meta`.
- `.hk-list__title` is 17px, weight 600. It stays on one line and truncates. Put long text in `__meta` or a separate paragraph.
- `.hk-list__icon` is a 40px rounded tile with a gray fill and a muted icon. Use it for a leading icon, as the avatar is used for a person. A bare `<svg>` as the first child is not styled as a tile.
- `a.hk-list__item` makes the row a link: inherited color, no underline, gray hover fill. A row that contains a direct-child `<a>` gets the same hover fill. Plain `<li>` rows have no hover fill.

## Accessibility

- A linked card is one link. Its name is all the text inside, so keep the title and meta short.
- Do not put buttons or links inside `a.hk-card`. Use a plain `.hk-card` with a `__footer` when the card has several actions.
- Name each panel: `<section class="hk-panel" aria-labelledby="…">` with the id on `.hk-panel__title`. The title is an `<h2>` under the page `<h1>`.
- Status needs text. The badge says "완료", not only a green dot.
- Icon buttons in a row name the row: `aria-label="이서준 더 보기"`.
- Decorative avatars and icons get `aria-hidden="true"`.
- `hk.js` adds no behavior to panels, cards or lists.

## Incorrect / Correct

Nested cards:

```html
<div class="hk-card"><div class="hk-card"><span class="hk-card__title">계약서 검토</span></div></div>
```

```html
<div class="hk-card"><span class="hk-card__title">계약서 검토</span><p class="hk-card__meta">문서 3개 · 2일 전</p></div>
```

A card around a whole page section:

```html
<div class="hk-card"><h2>팀원</h2><ul class="hk-list">...</ul></div>
```

```html
<section class="hk-panel" aria-labelledby="members"><div class="hk-panel__header"><h2 class="hk-panel__title" id="members">팀원</h2></div><ul class="hk-list">...</ul></section>
```

A panel inside a panel:

```html
<section class="hk-panel"><section class="hk-panel"><h2 class="hk-panel__title">팀원</h2></section></section>
```

```html
<section class="hk-panel"><div class="hk-panel__header"><h2 class="hk-panel__title">팀원</h2></div><ul class="hk-list">...</ul></section>
```

A list directly on the canvas:

```html
<div class="hk-content"><ul class="hk-list">...</ul></div>
```

```html
<div class="hk-content"><section class="hk-panel" aria-labelledby="members"><div class="hk-panel__header"><h2 class="hk-panel__title" id="members">팀원</h2></div><ul class="hk-list">...</ul></section></div>
```

A card per row of comparable data:

```html
<div class="hk-card"><span class="hk-card__title">클라우드</span><p class="hk-card__meta">2분기 412 · 3분기 468 · +13.6%</p></div>
```

```html
<section class="hk-panel" aria-labelledby="rev"><div class="hk-panel__header"><h2 class="hk-panel__title" id="rev">사업부별 매출</h2></div><div class="hk-table-wrap"><table class="hk-table">...</table></div></section>
```

Row action without the row name:

```html
<button class="hk-btn hk-btn--icon" type="button" aria-label="더 보기">...</button>
```

```html
<button class="hk-btn hk-btn--icon" type="button" aria-label="이서준 더 보기">...</button>
```

## Row actions

Each row with actions gets one icon button and its own menu. Give both a row-specific name.

```html
<li class="hk-list__item">
  <span class="hk-avatar" aria-hidden="true">이</span>
  <div class="hk-list__main"><span class="hk-list__title">이서준</span><span class="hk-list__meta">편집자 · seojun@company.com</span></div>
  <span class="hk-badge hk-badge--warning">초대 대기</span>
  <button class="hk-btn hk-btn--icon" type="button" popovertarget="row-menu-12" aria-haspopup="menu" aria-expanded="false" aria-label="이서준 더 보기"><svg class="hk-icon" aria-hidden="true"><use href="#i-more"/></svg></button>
  <div class="hk-menu" id="row-menu-12" popover role="menu" aria-label="이서준 작업">
    <button class="hk-menu__item" type="button" role="menuitem">권한 변경</button>
    <button class="hk-menu__item hk-menu__item--danger" type="button" role="menuitem" data-hk-dialog-open="remove-member">팀원 내보내기</button>
  </div>
</li>
```

After adding rows with JavaScript, call `HK.initMenus(listElement)`.

List or table: use a list when each row is one object read as a sentence (people, documents, conversations) with up to two lines of metadata. Use a table when users compare three or more values across rows.

## Panel parts

`.hk-panel__header` (title left, one action right), `.hk-panel__title`, `.hk-panel__desc` (one muted line under the title), `.hk-panel--flush` (no side padding, for lists that run edge to edge).
