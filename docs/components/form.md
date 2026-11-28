# Form

Form controls collect text, choices and settings, each with a label, optional help and an error.

## Use when / Don't use when

Use when the user enters or changes data: names, memos, options, settings.

Don't use when:

- The control runs an action and stores nothing. Use a button ([button.md](button.md)).
- The user picks a suggestion or filter in the chat pane. Use `.hk-chip` ([chat.md](chat.md)).
- The user types a chat message. Use `.hk-composer` ([chat.md](chat.md)).
- You show read-only values. Use `.hk-list` or `.hk-table` ([card-list.md](card-list.md), [table.md](table.md)).
- You would place a field directly on the gray canvas. Fields always sit in a `.hk-panel`, a dialog or the chat pane. Fields are gray and need the white surface behind them.

## Markup

Source: `examples/components.html` and `examples/settings.html`. The fields sit in a panel, which supplies the white background and the 16px gap between fields.

```html
<section class="hk-panel" aria-labelledby="s-general">
  <h2 class="hk-panel__title" id="s-general">일반</h2>
  <div class="hk-field">
    <label class="hk-label" for="ws-name">워크스페이스 이름</label>
    <input class="hk-input" id="ws-name" name="name" aria-describedby="ws-name-help">
    <p class="hk-help" id="ws-name-help">팀원 초대 메일과 공유 링크에 표시됩니다.</p>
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
- `.hk-help` and `.hk-error-text` are 15px, muted and danger colored.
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

