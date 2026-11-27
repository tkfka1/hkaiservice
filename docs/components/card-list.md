# Card and list

A card groups one repeated item. A list shows rows of the same kind with a title, metadata and an optional action.

## Use when / Don't use when

Use a card when each item is a self-contained unit the user opens, such as a project. Use a list for people, files and findings, where rows are scanned top to bottom.

Don't use when:

- The rows have several comparable columns. Use a table ([table.md](table.md)).
- You want a frame around one page section. Use `.hk-section` with a heading, or nothing. Never nest cards.
- You show a status or count. Use a badge ([feedback.md](feedback.md)).
- The content interrupts the user. Use a banner or dialog ([feedback.md](feedback.md), [overlays.md](overlays.md)).

## Markup

Source: `examples/components.html` and `index.html`.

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

```html
<ul class="hk-list">
  <li class="hk-list__item">
    <span class="hk-avatar" aria-hidden="true">이</span>
    <div class="hk-list__main"><span class="hk-list__title">이서준</span><span class="hk-list__meta">편집자 · seojun@company.com</span></div>
    <button class="hk-btn hk-btn--icon" type="button" aria-label="이서준 더 보기"><svg class="hk-icon" aria-hidden="true"><use href="#i-more"/></svg></button>
  </li>
  <li class="hk-list__item">
    <svg class="hk-icon" aria-hidden="true"><use href="#i-file"/></svg>
    <div class="hk-list__main"><span class="hk-list__title">3분기 IR 자료.pdf</span><span class="hk-list__meta">42쪽 · 2026-11-20</span></div>
    <span class="hk-badge hk-badge--success">분석 완료</span>
  </li>
</ul>
```

## Variants and states

- `.hk-card` is a flex column with 16px padding and a 12px radius. Parts: `__header` (title left, badge right), `__title`, `__meta`, `__footer` (wrapping row of buttons, pushed to the bottom).
- `a.hk-card` makes the whole card a link. It gets a stronger border on hover.
- A `.hk-card` inside a `.hk-card` loses its border and padding. This is a safety net, not a pattern.
- `.hk-list` is a bordered, rounded container. Rows are `.hk-list__item` with `__main`, `__title` and `__meta`. Rows have a divider and a 44px minimum height.
- `.hk-list__title` stays on one line and truncates. Put long text in `__meta` or a separate paragraph.
- `a.hk-list__item` exists in the CSS for linked rows: inherited color, no underline, muted hover fill. The examples do not use it.
- Use `.hk-grid` for card layouts. It fills columns of at least 16rem.

## Accessibility

- A linked card is one link. Its name is all the text inside, so keep the title and meta short.
- Do not put buttons or links inside `a.hk-card`. Use a plain `.hk-card` with a `__footer` when the card has several actions.
- Status needs text. The badge says "완료", not only a green dot.
- Icon buttons in a row name the row: `aria-label="이서준 더 보기"`.
- Decorative avatars and icons get `aria-hidden="true"`.
- `hk.js` adds no behavior to cards or lists.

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
<section class="hk-section" aria-labelledby="members"><h2 id="members">팀원</h2><ul class="hk-list">...</ul></section>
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
