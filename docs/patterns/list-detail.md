# Pattern: list and detail

For collections (documents, conversations, tickets) where the user picks one item and works on it.

## Structure

- The list page is a standard page (`docs/patterns/page.md`): the page header on the canvas, then a `.hk-panel` holding a `.hk-list` or `.hk-table-wrap`. Each row is a link (`a.hk-list__item`) to the detail page.
- The detail page uses `.hk-main__title` for the path (「문서 / 계약서_A사.pdf」), a page header with the item's actions, and tabs for its views. Each tab holds its own panels.
- The shell has three panes. When the right column shows the selected item (a document, a ticket, an agent's conversation), use `data-hk-right="detail"` on `.hk-shell`: sidebar | list | detail. The list is `.hk-main`, the user can resize it, and selecting an item calls `HK.openDetail()`. A product chooses chat or detail for the right column, never both ([shell.md](../shell.md#detail-variant)). If the product keeps the chat pane, a split view stays inside the page: put the list in `.hk-content--full` as a two-column `.hk-grid` with `--hk-grid-min: 20rem`. Below 900px it stacks.

```html
<section class="hk-panel" aria-labelledby="docs-title">
  <div class="hk-panel__header"><h2 class="hk-panel__title" id="docs-title">문서</h2></div>
  <ul class="hk-list">
    <li>
      <a class="hk-list__item" href="/docs/42">
        <span class="hk-list__icon"><svg class="hk-icon" aria-hidden="true"><use href="#i-file"/></svg></span>
        <div class="hk-list__main">
          <span class="hk-list__title">계약서_A사.pdf</span>
          <span class="hk-list__meta">12쪽 · 2026-11-20</span>
        </div>
        <span class="hk-badge hk-badge--success">분석 완료</span>
      </a>
    </li>
  </ul>
</section>
```

## Detail variant

- The list can be rows (`a.hk-list__item`) or object cards on a board ([object-card.md](../components/object-card.md)). Selecting one marks it `aria-current="true"`, fills `.hk-detail` and opens it.
- On wide screens open the first item at load. Below 900px the detail is a full-screen view with a back button, so open it only on a tap.
- Put the item's name and status in `.hk-detail__title` and `.hk-detail__meta`, its actions in `.hk-detail__actions`, and a close button (`data-hk-action="detail-close"`) last. Esc closes the detail through a shortcut you register ([palette.md](../components/palette.md)).
- If the selected item is in the URL, listen for `hk:detail-close`, call `preventDefault()` and navigate back to the list.
- The full page, with a dense board and a conversation in the detail: [workbench.md](workbench.md).

## Rules

- The row's main text is the item name; metadata goes in `.hk-list__meta`, status in one badge. A leading file or object icon sits in a `.hk-list__icon` tile. Rows have no dividers, and a linked row shows a gray fill on hover.
- Row actions (more, delete) are icon buttons with specific labels: `aria-label="계약서_A사.pdf 더 보기"`.
- Search and filters sit above the list, inside the same panel: `.hk-input` plus `.hk-chip[aria-pressed]` filters in `.hk-chips`. Don't leave them on the canvas.
- Empty results use `.hk-empty` in place of the list, with a way out (「필터 해제」) and no sentence.
