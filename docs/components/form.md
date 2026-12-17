# Form

Form controls collect text, choices and settings, each with a label, optional help and an error.

## Use when / Don't use when

Use when the user enters or changes data: names, memos, options, settings.

Don't use when:

- The control runs an action and stores nothing. Use a button ([button.md](button.md)).
- The user picks a suggestion or filter in the chat pane. Use `.hk-chip` ([chat.md](chat.md)).
- The user types a chat message. Use `.hk-composer` ([chat.md](chat.md)).
- You show read-only values. Use `.hk-list` or `.hk-table` ([card-list.md](card-list.md), [table.md](table.md)).
- You would place a field directly on the gray canvas. Fields always sit in a `.hk-panel`, a dialog or the chat pane. Fields are gray and need the white surface behind them. The one exception is the search and filter row of a list or board, which uses `.hk-toolbar` (see below).

## Markup

Source: `examples/components.html` and `examples/settings.html`. The fields sit in a panel, which supplies the white background and the 16px gap between fields.

```html
<section class="hk-panel" aria-labelledby="s-general">
  <h2 class="hk-panel__title" id="s-general">일반</h2>
  <div class="hk-field">
    <label class="hk-label" for="ws-name">워크스페이스 이름</label>
    <input class="hk-input" id="ws-name" name="name">
  </div>
  <div class="hk-field">
    <label class="hk-label" for="ws-email">알림 받을 이메일</label>
    <input class="hk-input" id="ws-email" type="email" value="admin@" aria-invalid="true" aria-describedby="ws-email-error">
    <p class="hk-error-text" id="ws-email-error">이메일 주소 형식이 아닙니다. 예: name@company.com</p>
  </div>
  <div class="hk-field">
    <label class="hk-label" for="ws-lang">기본 언어</label>
    <div class="hk-select"><select id="ws-lang" name="lang"><option selected>한국어</option><option>English</option></select></div>
  </div>
  <div class="hk-field">
    <label class="hk-label" for="ai-prompt">기본 지시문 <span class="hk-label__optional">(선택)</span></label>
    <textarea class="hk-textarea" id="ai-prompt" name="prompt"></textarea>
  </div>
  <fieldset class="hk-fieldset">
    <legend>답변 길이</legend>
    <label class="hk-check"><input type="radio" name="length" value="short"> 짧게: 핵심만 3문장 이내</label>
    <label class="hk-check"><input type="radio" name="length" value="normal" checked> 보통: 근거를 포함한 요약</label>
  </fieldset>
  <label class="hk-check"><input type="checkbox" name="summary" checked> 매주 월요일 사용량 요약 메일 받기</label>
  <label class="hk-switch"><input type="checkbox" role="switch" name="cite" checked> 답변에 출처 표시</label>
</section>
```

## Variants and states

- `.hk-input`, `.hk-textarea` and the `<select>` are gray filled shapes (`--hk-color-bg-field`) with a 12px radius and no resting border. They are 52px tall, with 17px text and 16px side padding. The textarea is at least 104px tall.
- Hover darkens the fill. Focus shows a 2px blue border (`--hk-color-border-focus`) and a white fill.
- `aria-invalid="true"` on `.hk-input`, `.hk-textarea` or the `<select>` gives a 2px danger border. Pair it with `.hk-error-text`.
- `disabled` mutes the text and shows the not-allowed cursor. The fill stays gray. `.hk-check` and `.hk-switch` dim their label too, and the switch track fades.
- `.hk-label` is 15px, weight 600. `.hk-label__optional` marks an optional field with muted, regular-weight text.
- `.hk-help` and `.hk-error-text` are 15px, muted and danger colored. Use `.hk-help` only for a limit (「30자 이내」, 「PDF만 가능」), never to describe the field. An error says what to fix (「name@company.com 형식으로 입력해 주세요」).
- `.hk-switch` is a 52px by 32px track with a white 26px thumb. Off is the gray emphasis fill, on is accent blue. `.hk-check` uses native 22px checkboxes and radios with the accent color. Both have 17px labels.
- `.hk-select` is a wrapper `<div>`. It draws the chevron. The class does not go on the `<select>`.
- `.hk-check` wraps a native checkbox or radio. `.hk-switch` wraps `<input type="checkbox" role="switch">`.

## Accessibility

- Every control has a visible `<label for>` or sits inside `.hk-check` or `.hk-switch`. A placeholder is not a label.
- Link help and error text with `aria-describedby`. Set `aria-invalid="true"` on the control. `hk.js` does not validate or announce errors. To announce a summary after submit, call `HK.announce(message)`.
- Use `<fieldset>` and `<legend>` for radio groups. The legend gets label styling.
- Input text is 17px. Inputs and selects are 52px tall on every pointer. Textarea has a 6.5rem (104px) minimum height.
- Check and switch labels are at least 36px tall, and 44px on `(pointer: coarse)`. The whole label is clickable, so keep the text inside the label.
- Focus on inputs changes the border to the focus color (the outline is removed, the 2px border replaces it). Switch and check use the 2px ring.
- The field has no resting border, so the label is the only thing that marks it. Never leave a field without a visible label.
- Use `.hk-switch` for a setting that is on or off. Use `.hk-check` to choose items or confirm a statement.

## Incorrect / Correct

Placeholder as the only label:

```html
<input class="hk-input" placeholder="이메일">
```

```html
<label class="hk-label" for="ws-email">이메일</label>
<input class="hk-input" id="ws-email" type="email">
```

Field directly on the canvas:

```html
<div class="hk-content"><div class="hk-field"><label class="hk-label" for="n">이름</label><input class="hk-input" id="n"></div></div>
```

```html
<div class="hk-content"><section class="hk-panel" aria-labelledby="s-name"><h2 class="hk-panel__title" id="s-name">일반</h2><div class="hk-field"><label class="hk-label" for="n">이름</label><input class="hk-input" id="n"></div></section></div>
```

Outlined field drawn by hand:

```html
<input class="hk-input" style="border: 1px solid #ccc; background: #fff">
```

```html
<input class="hk-input">
```

Error shown by color only, not linked to the field:

```html
<input class="hk-input" style="border-color: red">
<p>잘못된 값</p>
```

```html
<input class="hk-input" aria-invalid="true" aria-describedby="e1">
<p class="hk-error-text" id="e1">이메일 주소 형식이 아닙니다. 예: name@company.com</p>
```

Select without the wrapper:

```html
<select class="hk-select" id="ws-lang"><option>한국어</option></select>
```

```html
<div class="hk-select"><select id="ws-lang"><option>한국어</option></select></div>
```

## Settings rows

In settings, each on/off option is a full-width row: label and description on the left, switch on the right.

```html
<div class="hk-stack hk-gap-0">
  <label class="hk-switch hk-switch--row">
    <input type="checkbox" role="switch" name="cite" checked>
    <span>답변에 출처 표시<span class="hk-row-desc">근거 문서와 쪽수를 답변 아래에 보여 줍니다.</span></span>
  </label>
</div>
```

The switch is 44×26px; the whole 56px row is the click target. Checkboxes and radios are drawn by the CSS (22px, 2px border, blue when checked) so they look the same in both themes. `.hk-check--row` gives a checkbox the same row layout.

Form actions go in `.hk-actions` after the last field panel and before any danger zone. On narrow screens the buttons share the full width. Destructive settings use `.hk-btn--danger-subtle` on the page and `.hk-btn--danger` only inside the confirm dialog.

## Setting rows for any control

`.hk-switch--row` fits a lone switch. For every other control (segmented control, select, swatches, button), use `.hk-settings` and `.hk-setting`: the label and description on the left, the control on the right. Rows sit in a `.hk-panel`. Source: `examples/settings.html` (화면 panel).

```html
<section class="hk-panel" aria-labelledby="s-look">
  <h2 class="hk-panel__title" id="s-look">화면</h2>
  <div class="hk-settings">
    <div class="hk-setting">
      <span class="hk-setting__label" id="lbl-size">글자 크기<span class="hk-setting__desc">이 기기에만 적용</span></span>
      <fieldset class="hk-segmented hk-setting__control" aria-labelledby="lbl-size">
        <label><input type="radio" name="text-size" value="sm" data-hk-text-size>작게</label>
        <label><input type="radio" name="text-size" value="md" data-hk-text-size checked>보통</label>
        <label><input type="radio" name="text-size" value="lg" data-hk-text-size>크게</label>
      </fieldset>
    </div>
    <div class="hk-setting">
      <span class="hk-setting__label" id="lbl-lang">기본 언어</span>
      <div class="hk-setting__control"><div class="hk-select"><select aria-labelledby="lbl-lang"><option>한국어</option><option>English</option></select></div></div>
    </div>
  </div>
</section>
```

- `.hk-settings` stacks rows. `.hk-setting` is a row at least 56px tall with 12px vertical padding and a hairline between rows. It wraps: on a narrow panel the control moves below the label.
- `__label` is the setting name (label type). `__desc` inside it is one muted line, used only for a limit the user could miss, such as where the setting applies (「이 기기에만 적용」). Do not use it to say what the setting does. `__control` wraps the control and pushes it to the inline end. A single control can also sit directly in the row (the `.hk-swatches` fieldset does in `examples/settings.html`), and the row's space-between layout puts it at the end.
- Name the control with `aria-labelledby` pointing to the `__label` id. A `<fieldset>` needs a legend. When the row label already shows the name, hide the legend with `.hk-visually-hidden`.
- Settings that apply at once need no sentence saying so. See [copy.md](../patterns/copy.md).

## Toolbar on the canvas

A list or board has a search field and filters above it. They sit on the canvas, not in a panel. Wrap them in `.hk-toolbar`. This is the only place where fields sit on the canvas. Source: `examples/workbench.html`.

```html
<div class="hk-toolbar" role="search">
  <label class="hk-visually-hidden" for="wb-search">목록 검색</label>
  <input class="hk-input" id="wb-search" type="search" placeholder="제목, 경로, 메모로 찾기 ( / )">
  <div class="hk-select"><select aria-label="호스트"><option>모든 호스트</option><option>맥북</option></select></div>
  <button class="hk-btn" type="button">선택</button>
</div>
```

- `.hk-toolbar` is a wrapping row with an 8px gap. An `.hk-input` directly in it grows to fill the row (basis 14rem).
- Inside it, `.hk-input` and the `<select>` get a white surface, the field border color, a 1px inset edge and the raised shadow, because the gray field fill would vanish on the gray canvas. Their height is the medium control size and their text is UI size.
- A default `.hk-btn` in it gets the white surface and the raised shadow too. `--primary`, `--ghost` and `--icon` buttons keep their own look.
- The toolbar does not change field behavior. Fields still need a visible label or a `.hk-visually-hidden` label, and `aria-label` on a select with no visible label. Keep `/` free as the search shortcut ([palette.md](palette.md)).
- Use it for filtering. Fields that collect data still go in a panel.

Field on the canvas without the toolbar:

```html
<div class="hk-content"><input class="hk-input" type="search" aria-label="검색"></div>
```

```html
<div class="hk-content"><div class="hk-toolbar" role="search"><input class="hk-input" type="search" aria-label="검색"></div></div>
```

Settings row built by hand:

```html
<div style="display: flex; justify-content: space-between"><span>글자 크기</span><fieldset class="hk-segmented">…</fieldset></div>
```

```html
<div class="hk-setting"><span class="hk-setting__label" id="lbl-size">글자 크기</span><fieldset class="hk-segmented hk-setting__control" aria-labelledby="lbl-size">…</fieldset></div>
```
