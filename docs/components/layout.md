# Layout utilities

Small helpers for arranging components. Compose them with components; do not build whole pages from utilities.

## Use when / Don't use when

- Use `.hk-stack` for a vertical column of items, `.hk-cluster` for a wrapping row (buttons, badges), `.hk-grid` for equal columns (cards).
- Don't use them to recreate a component. A panel is `.hk-panel`, a list is `.hk-list`, a toolbar is `.hk-toolbar`.

## Markup

```html
<div class="hk-stack hk-gap-6"> … </div>
<div class="hk-cluster"> <button class="hk-btn">…</button> <span class="hk-spacer"></span> <button class="hk-btn hk-btn--primary">…</button> </div>
<div class="hk-grid" style="--hk-grid-min: 13rem"> <div class="hk-card">…</div> … </div>
<div class="hk-actions"> <button class="hk-btn hk-btn--primary hk-btn--lg">변경 사항 저장</button> <button class="hk-btn hk-btn--ghost hk-btn--lg">되돌리기</button> </div>
<section class="hk-section"> <div class="hk-section__header"><h2>…</h2><button class="hk-btn hk-btn--ghost hk-btn--sm">전체 보기</button></div> … </section>
```

## Variants and states

| Class | Effect |
| --- | --- |
| `.hk-stack` | Column with `--hk-gap` (default 16px). |
| `.hk-cluster` | Wrapping row, centered vertically, `--hk-gap` (default 8px). |
| `.hk-grid` | Auto-fit columns at least `--hk-grid-min` wide (default 16rem). |
| `.hk-gap-0`, `.hk-gap-1`, `.hk-gap-2`, `.hk-gap-3`, `.hk-gap-4`, `.hk-gap-6`, `.hk-gap-8` | Set `--hk-gap` to the matching `--hk-space-*` step (0 = none). |
| `.hk-spacer` | Takes the free space in a row, pushing later items to the end. |
| `.hk-actions` | Form or page actions; buttons share the width on narrow screens. |
| `.hk-section`, `.hk-section__header` | A titled group on the canvas without a panel; header puts the title left and an action right. |
| `.hk-btn--block` | A full-width button. |
| `.hk-card__footer` | Row of actions pushed to the bottom of a card. |
| `.hk-text-muted`, `.hk-text-success`, `.hk-text-danger`, `.hk-text-warning` | Text color by role. |
| `.hk-text-ui`, `.hk-text-caption` | UI or caption type. |
| `.hk-num` | Tabular figures for numbers that line up. |
| `.hk-truncate` | One line with an ellipsis. |
| `.hk-prose-width` | Readable line length for long text. |
| `.hk-visually-hidden` | Hidden on screen, read by screen readers. |

## Accessibility

- Layout classes change only position, never reading order. Keep DOM order meaningful.
- Color-only text classes never carry meaning alone; pair `.hk-text-danger` with words that say what failed.
- Use `.hk-visually-hidden` for labels of icon-only controls or search fields, not to hide content from everyone.

## Incorrect / Correct

```html
<!-- Incorrect: utilities rebuilding a panel -->
<div class="hk-stack" style="background: white; border-radius: 20px; padding: 24px">…</div>
<!-- Correct -->
<section class="hk-panel">…</section>
```

```html
<!-- Incorrect: margin to push a button right -->
<button class="hk-btn" style="margin-left: auto">…</button>
<!-- Correct -->
<div class="hk-cluster"><span class="hk-spacer"></span><button class="hk-btn">…</button></div>
```
