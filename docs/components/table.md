# Table

A table compares several attributes across rows of the same kind.

## Use when / Don't use when

Use when rows share columns the user compares or scans: figures, models, usage, status by item.

Don't use when:

- Each row has one title and one line of metadata. Use `.hk-list` ([card-list.md](card-list.md)).
- Items are rich units the user opens. Use `.hk-card` ([card-list.md](card-list.md)).
- You lay out a page or form in columns. Use `.hk-grid`, `.hk-stack` or `.hk-cluster`.
- You would place the table directly on the canvas. Put it in a `.hk-panel` ([card-list.md](card-list.md)).
- A table appears inside an assistant answer. Use a plain `<table>` in `.hk-prose` ([chat.md](chat.md)).

## Markup

Source: `index.html`. The table sits in a panel. Copy the wrapper and `scope="col"`.

```html
<section class="hk-panel" aria-labelledby="revenue-title">
  <div class="hk-panel__header"><h2 class="hk-panel__title" id="revenue-title">사업부별 매출</h2><span class="hk-text-muted hk-text-ui">단위: 억 원</span></div>
  <div class="hk-table-wrap">
    <table class="hk-table">
      <thead>
        <tr><th scope="col">사업부</th><th scope="col" class="hk-num">2분기</th><th scope="col" class="hk-num">3분기</th><th scope="col" class="hk-num">증감</th><th scope="col">상태</th></tr>
      </thead>
      <tbody>
        <tr><td>클라우드</td><td class="hk-num">412</td><td class="hk-num">468</td><td class="hk-num">+13.6%</td><td><span class="hk-badge hk-badge--success">목표 달성</span></td></tr>
        <tr><td>모바일</td><td class="hk-num">305</td><td class="hk-num">297</td><td class="hk-num">−2.6%</td><td><span class="hk-badge hk-badge--warning">주의</span></td></tr>
        <tr><td>하드웨어</td><td class="hk-num">96</td><td class="hk-num">71</td><td class="hk-num">−26.0%</td><td><span class="hk-badge hk-badge--danger">미달</span></td></tr>
      </tbody>
    </table>
  </div>
</section>
```

## Variants and states

- `.hk-table-wrap` has no border. Alone it is a white block with a 20px radius and 8px 12px padding. Directly inside a `.hk-panel` it becomes transparent, drops its padding and pulls 8px past the panel padding on each side, so the first column lines up with the panel title. It scrolls horizontally when the table is wider than the pane.
- `.hk-table` cells do not wrap (`white-space: nowrap`). Keep cell text short. Cells have 16px vertical and 8px horizontal padding, and body text is 17px.
- Only a 1px hairline (`--hk-color-border-default`) separates body rows. There is no header fill, no header rule, no outer border and no hover fill.
- The header row is plain text: 15px, weight 500, muted.
- `<caption>` is optional. It uses heading type (20px, bold). With a panel title above the table you do not need it.
- `.hk-num` right-aligns a column and uses tabular figures. Put it on both the `<th>` and the `<td>`. In a `<td>` it also sets weight 600, so numbers stand out from text cells.
- Cells can hold badges, links and buttons.
- The CSS has no sorting, selection, sticky header or pagination. Build those in your app.

## Accessibility

- Use a real `<table>`. Header cells are `<th scope="col">`. Use `scope="row"` for a row header.
- Name the table. Inside a panel, the panel's `aria-labelledby` names the section and the unit sits next to the title ("단위: 억 원"). Outside a panel, use `<caption>` with the unit, for example "사업부별 매출 (단위: 억 원)", or `aria-label`.
- Status in a cell is a badge with text, not a colored cell.
- Format numbers with thousands separators, a real minus sign (−) and dates as `2026-11-27 18:40`.
- Controls in cells follow the 44px touch rule on their own. Icon buttons need `aria-label` that names the row.
- `hk.js` adds no behavior to tables.

## Incorrect / Correct

A grid of divs that looks like a table:

```html
<div class="hk-grid"><div>클라우드</div><div>468</div></div>
```

```html
<div class="hk-table-wrap"><table class="hk-table"><thead><tr><th scope="col">사업부</th><th scope="col" class="hk-num">3분기</th></tr></thead>
<tbody><tr><td>클라우드</td><td class="hk-num">468</td></tr></tbody></table></div>
```

A table directly on the canvas, or with its own border:

```html
<div class="hk-content"><div class="hk-table-wrap" style="border: 1px solid #ccc"><table class="hk-table">...</table></div></div>
```

```html
<div class="hk-content"><section class="hk-panel" aria-labelledby="rev"><div class="hk-panel__header"><h2 class="hk-panel__title" id="rev">사업부별 매출</h2></div><div class="hk-table-wrap"><table class="hk-table">...</table></div></section></div>
```

Numbers aligned by inline style, header cells without scope:

```html
<tr><th>3분기</th></tr>
<tr><td style="text-align: right">468</td></tr>
```

```html
<tr><th scope="col" class="hk-num">3분기</th></tr>
<tr><td class="hk-num">468</td></tr>
```

Status shown by color alone:

```html
<td><span class="hk-badge hk-badge--danger"></span></td>
```

```html
<td><span class="hk-badge hk-badge--danger">미달</span></td>
```
