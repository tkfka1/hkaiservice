# Pattern: standard page

The default layout for any screen inside `.hk-content`. Example: `index.html`.

## Structure

1. `.hk-page-header`: one `<h1>`, a one-line description in `.hk-page-header__desc`, and up to three actions. At most one is `.hk-btn--primary`; extra actions go in a menu (「더 보기」).
2. Optional `.hk-banner` for page-level state (errors, partial results). Not for marketing.
3. Optional tabs (`[data-hk-tabs]`) when the page has 2–5 views of the same object.
4. `.hk-section` blocks, each with an `<h2>` and one kind of content: a table, a list, a form, or an empty state.

```html
<div class="hk-content">
  <div class="hk-page-header">
    <div class="hk-page-header__text">
      <h1>3분기 실적 분석</h1>
      <p class="hk-page-header__desc">문서 8개 · 마지막 분석 2026-11-27 18:40</p>
    </div>
    <div class="hk-page-header__actions">
      <button class="hk-btn" type="button">내보내기</button>
      <button class="hk-btn hk-btn--primary" type="button">문서 올리기</button>
    </div>
  </div>

  <section class="hk-section" aria-labelledby="sec-docs">
    <div class="hk-section__header">
      <h2 id="sec-docs">문서</h2>
      <button class="hk-btn hk-btn--ghost hk-btn--sm" type="button">전체 보기</button>
    </div>
    <ul class="hk-list">…</ul>
  </section>
</div>
```

## Rules

- `.hk-main__title` (in the header bar) shows the location. Top-level pages show only their name (「팀원」); nested pages show the path (「프로젝트 / 3분기 실적 분석」). The `<h1>` repeats the object or page name.
- Spacing between sections comes from `.hk-content` (24px). Do not add margins.
- Prefer one table or list over many cards. Use `.hk-grid` of `.hk-card` only for a collection of similar objects (projects, templates).
- Loading: show `.hk-skeleton` lines in place of the content, not a full-page spinner.
- Empty: replace the section content with `.hk-empty` (what will appear here + one action).
