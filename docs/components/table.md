# Table

A table compares several attributes across rows of the same kind.

## Use when / Don't use when

Use when rows share columns the user compares or scans: figures, models, usage, status by item.

Don't use when:

- Each row has one title and one line of metadata. Use `.hk-list` ([card-list.md](card-list.md)).
- Items are rich units the user opens. Use `.hk-card` ([card-list.md](card-list.md)).
- You lay out a page or form in columns. Use `.hk-grid`, `.hk-stack` or `.hk-cluster`.
- A table appears inside an assistant answer. Use a plain `<table>` in `.hk-prose` ([chat.md](chat.md)).

## Markup

Source: `index.html`. Copy the wrapper, the caption and `scope="col"`.

```html
<div class="hk-table-wrap">
  <table class="hk-table">
    <caption>사업부별 매출 (단위: 억 원)</caption>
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
```

## Variants and states

- `.hk-table-wrap` draws the border and 12px radius, and scrolls horizontally when the table is wider than the pane.
- `.hk-table` cells do not wrap (`white-space: nowrap`). Keep cell text short.
- `<caption>` is optional. It uses label styling with padding. Without it, the header row has no top border.
- The header row has a sunken fill and label type. Body rows get a sunken fill on hover.
- `.hk-num` right-aligns a column and uses tabular figures. Put it on both the `<th>` and the `<td>`.
- Cells can hold badges, links and buttons.
- The CSS has no sorting, selection, sticky header or pagination. Build those in your app.

## Accessibility

- Use a real `<table>`. Header cells are `<th scope="col">`. Use `scope="row"` for a row header.
- The caption names the table and carries the unit, for example "(단위: 억 원)". Without a caption, label the table another way, for example with `aria-label`.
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
