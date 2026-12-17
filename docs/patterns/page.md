# Pattern: standard page

The default layout for any screen inside `.hk-content`. Example: `index.html`.

## Structure

The page area is a gray canvas (`--hk-color-bg-canvas`). The sidebar, `.hk-main` and `.hk-content` all share it. Content that holds data sits in white `.hk-panel`s on top of it. Forms, lists and tables never sit directly on the canvas.

1. `.hk-page-header`: one `<h1>` (26px, bold), an optional `.hk-page-header__desc` that holds facts (「문서 8개 · 마지막 분석 2026-11-27 18:40」), never a sentence about what the page is for, and up to three actions. It sits directly on the canvas. At most one action is `.hk-btn--primary`; extra actions go in a menu (「더 보기」).
2. Optional `.hk-banner` for page-level state (errors, partial results). A banner is its own container, so it may sit on the canvas. Not for marketing.
3. Optional tabs (`[data-hk-tabs]`) when the page has 2–5 views of the same object. The segmented control sits on the canvas; each tab holds panels.
4. Optional row of key numbers: `.hk-card`s in a `.hk-grid` on the canvas, at most four.
5. One `.hk-panel` per section, each with a `.hk-panel__header` holding an `<h2 class="hk-panel__title">` and an optional action. A panel holds one kind of content: a table, a list, a form, or an empty state.

```html
<div class="hk-content">
  <div class="hk-page-header">
    <div class="hk-page-header__text">
      <h1>3분기 실적 분석</h1>
      <p class="hk-page-header__desc">문서 8개 · 마지막 분석 2026-11-27 18:40</p>
    </div>
    <div class="hk-page-header__actions">
      <button class="hk-btn" type="button">더 보기</button>
      <button class="hk-btn hk-btn--primary" type="button">문서 올리기</button>
    </div>
  </div>

  <div class="hk-grid" style="--hk-grid-min: 10rem">
    <div class="hk-card"><p class="hk-card__meta">3분기 매출</p><p class="hk-card__value">1,037억 원</p></div>
    <div class="hk-card"><p class="hk-card__meta">확인이 필요한 항목</p><p class="hk-card__value">3건</p></div>
  </div>

  <section class="hk-panel" aria-labelledby="findings-title">
    <div class="hk-panel__header">
      <h2 class="hk-panel__title" id="findings-title">주요 발견</h2>
      <button class="hk-btn hk-btn--ghost hk-btn--sm" type="button">전체 보기</button>
    </div>
    <ul class="hk-list">…</ul>
  </section>

  <section class="hk-panel" aria-labelledby="revenue-title">
    <div class="hk-panel__header"><h2 class="hk-panel__title" id="revenue-title">사업부별 매출</h2><span class="hk-text-muted hk-text-ui">단위: 억 원</span></div>
    <div class="hk-table-wrap"><table class="hk-table">…</table></div>
  </section>
</div>
```

## Rules

- `.hk-main__title` (in the header bar) shows the location. Top-level pages show only their name (「팀원」); nested pages show the path (「프로젝트 / 3분기 실적 분석」). The `<h1>` repeats the object or page name.
- `.hk-content` is at most 60rem (960px) wide and centered. It spaces its children 16px apart (12px when `.hk-main` is narrower than 40rem). Do not add margins between panels.
- Panels are never nested. Inside a panel, group things with spacing, not with lines or more containers. A `.hk-list` or `.hk-table-wrap` placed directly in a panel drops its own white background.
- Don't put a form field, `.hk-list` or `.hk-table-wrap` directly in `.hk-content`. Wrap it in a `.hk-panel`.
- Prefer one table or list over many cards. Use `.hk-grid` of `.hk-card` only for key numbers or a collection of similar objects (projects, templates), and keep the cards on the canvas, not inside a panel.
- `.hk-section` has no background. Use it to group content that is not a page section; page sections use `.hk-panel`.
- Loading: show `.hk-skeleton` lines inside the panel that will hold the content, not a full-page spinner.
- Empty: replace the panel content with `.hk-empty` (icon + the action that fills it, no sentence). For a whole empty section use `<div class="hk-empty hk-panel">`, as in `index.html`.
