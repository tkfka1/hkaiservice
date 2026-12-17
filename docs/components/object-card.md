# Object card and board

An object card shows one live item (an agent, a job, a ticket) with its status, a short preview and a few actions. A board lays cards out in columns. Status is shown the same way everywhere with `data-status`.

## Use when / Don't use when

Use when the page lists live objects that change state while the user watches, and the user opens one to work on it. Pair it with the detail pane ([shell.md](../shell.md#detail-variant)) and the filter row below. The full page layout is in [workbench.md](../patterns/workbench.md).

Don't use when:

- You show a key number or a collection of static things (projects, templates). Use `.hk-card` in a `.hk-grid` ([card-list.md](card-list.md)).
- The items are documents or rows with metadata. Use `.hk-list` or `.hk-table` ([card-list.md](card-list.md), [table.md](table.md)).
- The item is a notice about the page. Use a banner ([feedback.md](feedback.md)).

## Markup

Source: `examples/workbench.html`. Cards sit on the canvas, inside `.hk-board__col` columns.

```html
<div class="hk-chips hk-chips--scroll" role="group" aria-label="상태로 거르기">
  <button class="hk-chip" type="button" aria-pressed="false" data-status="running"><span class="hk-dot" aria-hidden="true"></span>실행 중 <b class="hk-chip__count">2</b></button>
  <button class="hk-chip" type="button" aria-pressed="false" data-status="attention"><span class="hk-dot" aria-hidden="true"></span>확인 필요 <b class="hk-chip__count">1</b></button>
</div>

<div class="hk-board">
  <section class="hk-board__col" aria-labelledby="col-1">
    <h2 class="hk-board__head" id="col-1"><span class="hk-dot" data-status="running" aria-hidden="true"></span>이번 주 출시 <span class="hk-board__count">3</span></h2>

    <article class="hk-card hk-card--object" data-status="attention" data-agent="a2">
      <div class="hk-card__top"><span class="hk-badge" data-status="attention">권한 요청</span><time>2분 전</time></div>
      <button class="hk-card__open" type="button">로그인 버그 수정</button>
      <p class="hk-card__meta">claude-sonnet-5</p>
      <div class="hk-approval hk-approval--inline">
        <span>명령 실행: npm test -- auth</span>
        <button class="hk-btn hk-btn--primary hk-btn--sm" type="button">허용</button>
        <button class="hk-btn hk-btn--sm" type="button">거절</button>
      </div>
      <div class="hk-card__tags"><span class="hk-tag">맥북</span><span class="hk-tag">shop</span></div>
    </article>

    <article class="hk-card hk-card--object" data-status="running" data-agent="a1" aria-current="true" style="--hk-card-h: 11rem">
      <div class="hk-card__top"><span class="hk-badge" data-status="running">실행 중</span><time>1분 전</time></div>
      <button class="hk-card__open" type="button">결제 모듈 리팩터링</button>
      <p class="hk-card__meta">claude-sonnet-5 · 메모: 금요일 배포 전 끝내기</p>
      <p class="hk-card__quote">PaymentService를 세 파일로 나누고 있습니다. 테스트 12개 중 9개 통과.</p>
      <div class="hk-card__tags"><span class="hk-tag">맥북</span><span class="hk-tag">shop</span></div>
    </article>
  </section>
</div>
```

Secondary actions that appear on hover or focus:

```html
<article class="hk-card hk-card--object" data-status="idle">
  <button class="hk-card__open" type="button">README 한국어 번역</button>
  <div class="hk-reveal"><button class="hk-btn hk-btn--ghost hk-btn--sm" type="button">보관하기</button></div>
</article>
```

## Variants and states

Status (`data-status` on the card, badge, dot or chip):

| Value | Label | Color |
| --- | --- | --- |
| `running` | 실행 중 | accent. The dot pulses. |
| `attention` | 확인 필요 | warning |
| `error` | 오류 | danger |
| `idle` | 대기 | subtle gray |
| `success` | 완료 | success |

- `.hk-dot` is an 8px mark. It takes the color and shape of its own `data-status` or of the nearest ancestor with one, so a dot inside a card, chip or column head follows that status: `idle` ring, `running` bullseye, `success` circle, `attention` triangle, `error` diamond. A `running` dot pulses. The pulse stops under `prefers-reduced-motion`.
- `.hk-badge[data-status]` adds the same 8px shape before the text. `running`, `attention`, `error` and `success` get a subtle tint with colored text. `idle` keeps the default gray badge.
- `.hk-card--object` is a card with a raised shadow, an inset 1px edge and 16px padding. On hover it lifts by 1px and takes the overlay shadow. The lift stops under `prefers-reduced-motion`.
- `data-status` on the card draws a 3px bar along the top edge in the status color. `idle` has no bar.
- `aria-current="true"` or `aria-selected="true"` draws a 2px accent ring. Use it for the item that is open in the detail pane.
- Fixed height: set `--hk-card-h` in the `style` attribute (`style="--hk-card-h: 11rem"`). A board stays steady while previews update. The CSS matches the inline style, so setting the property from a stylesheet has no effect. `.hk-card__tags` moves to the bottom of a fixed-height card.
- `.hk-card__top`: a caption row. The status badge is on the left and the time on the right.
- `.hk-card__open`: the title as a button. See the next section.
- `.hk-card__meta`: one muted line, for example the model and a note. `.hk-card__title` is a title row for a dot plus a one-line name (`<span class="hk-dot"></span><span>이름</span>`). The name gets an ellipsis.
- `.hk-card__quote`: the latest message or preview. Two lines, then an ellipsis, with a rule on the inline start.
- `.hk-card__tags` holds `.hk-tag` labels (22px tall, 1px edge, muted caption text) for host, project and similar.
- `.hk-reveal`: hidden until the pointer is over the card (or a `.hk-list__item` or `.hk-msg`), or focus is inside it. On touch screens (`hover: none` or `pointer: coarse`) it is always visible.
- `.hk-board`: a grid of columns. The minimum column width is `--hk-board-col` (default 17rem). Set it in `style`. `.hk-board__col` is a gray column with 12px padding. `.hk-board__head` is the column title row (a heading with an optional `.hk-dot`). `.hk-board__count` is the muted number after the title.
- Filter row: `.hk-chip` with `data-status`, a `.hk-dot` and `.hk-chip__count`. The count is bold, uses tabular digits and takes the status color. Put the chips in `.hk-chips.hk-chips--scroll` so they stay on one line and scroll sideways on a narrow screen. The scrollbar is hidden and the chips do not shrink.

### Why the title is a stretched button

The card contains other controls: allow and deny buttons, links, a select. A button or a link cannot contain them, because interactive elements may not nest. So the card is an `<article>`, and its title is the one button that opens it. Its `::after` covers the whole card, so a click anywhere on the card opens the item.

- Inner `.hk-btn`, `.hk-tag`, `.hk-approval`, `.hk-reveal`, `select` and links other than `.hk-card__open` sit above the stretched area (`position: relative` and a raised `z-index`), so they get their own clicks.
- Any other interactive element you add inside the card needs `position: relative` and `z-index: var(--hk-z-raised)` for the same reason.
- The focus ring is drawn around the card when the title button has keyboard focus.

## Accessibility

- The card is an `<article>`. Its open button is named by the title text, so write a specific title (「결제 모듈 리팩터링」, not 「열기」).
- Status is never color alone. The badge carries a text label, and a dot next to text is `aria-hidden="true"`. A chip reads as its label and count, for example "실행 중 2".
- Filter chips are toggle buttons with `aria-pressed`. `hk.js` does not toggle them. Your code sets `aria-pressed` and filters the cards. Give the row `role="group"` and an `aria-label`.
- Mark the open card with `aria-current="true"`. Use `aria-selected="true"` only when the cards are options of a listbox or grid.
- `.hk-reveal` content is visible whenever the card or something inside it has keyboard focus, so keyboard users reach it. Do not put the only way to do something behind `.hk-reveal` on a device that cannot hover. It is always visible on touch.
- A live count or status change is announced with `HK.announce(text)`, once per change that matters (for example a new 「확인 필요」 card), not per update.
- Board columns are `<section>` elements named by their heading with `aria-labelledby`.

## Incorrect / Correct

Whole card as a button with other buttons inside:

```html
<button class="hk-card hk-card--object"><span>결제 모듈 리팩터링</span><button class="hk-btn">허용</button></button>
```

```html
<article class="hk-card hk-card--object" data-status="attention">
  <button class="hk-card__open" type="button">결제 모듈 리팩터링</button>
  <button class="hk-btn hk-btn--sm" type="button">허용</button>
</article>
```

Status by color only:

```html
<span class="hk-dot" data-status="error"></span>
```

```html
<span class="hk-badge" data-status="error">오류</span>
```

Card height that changes with the preview text, so the board jumps while it updates:

```html
<article class="hk-card hk-card--object" data-status="running">…</article>
```

```html
<article class="hk-card hk-card--object" data-status="running" style="--hk-card-h: 11rem">…</article>
```

Action that exists only on hover:

```css
.card .actions { opacity: 0; } .card:hover .actions { opacity: 1; }
```

```html
<div class="hk-reveal"><button class="hk-btn hk-btn--ghost hk-btn--sm" type="button">보관하기</button></div>
```

Colors written by hand for each status:

```html
<span class="hk-badge" style="background: #fdecee; color: #c00">오류</span>
```

```html
<span class="hk-badge" data-status="error">오류</span>
```
