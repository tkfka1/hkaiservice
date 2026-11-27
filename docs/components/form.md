# Form

Form controls collect text, choices and settings, each with a label, optional help and an error.

## Use when / Don't use when

Use when the user enters or changes data: names, memos, options, settings.

Don't use when:

- The control runs an action and stores nothing. Use a button ([button.md](button.md)).
- The user picks a suggestion or filter in the chat pane. Use `.hk-chip` ([chat.md](chat.md)).
- The user types a chat message. Use `.hk-composer` ([chat.md](chat.md)).
- You show read-only values. Use `.hk-list` or `.hk-table` ([card-list.md](card-list.md), [table.md](table.md)).

## Markup

Source: `examples/components.html` and `examples/settings.html`.

```html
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
```

## Variants and states

- `aria-invalid="true"` on `.hk-input`, `.hk-textarea` or the `<select>` gives a danger border. Pair it with `.hk-error-text`.
- `disabled` gives a muted fill and text. `.hk-check` and `.hk-switch` dim their label too.
- `.hk-label__optional` marks an optional field with muted text.
- `.hk-help` is muted 14px text under the control.
- `.hk-select` is a wrapper `<div>`. It draws the chevron. The class does not go on the `<select>`.
- `.hk-check` wraps a native checkbox or radio. `.hk-switch` wraps `<input type="checkbox" role="switch">`.

## Accessibility

- Every control has a visible `<label for>` or sits inside `.hk-check` or `.hk-switch`. A placeholder is not a label.
- Link help and error text with `aria-describedby`. Set `aria-invalid="true"` on the control. `hk.js` does not validate or announce errors. To announce a summary after submit, call `HK.announce(message)`.
- Use `<fieldset>` and `<legend>` for radio groups. The legend gets label styling.
- Input text is 16px. Inputs and selects are 40px tall and 44px on `(pointer: coarse)`. Textarea has a 5.5rem minimum height.
- On `(pointer: coarse)` check and switch labels are at least 44px tall. The whole label is clickable, so keep the text inside the label.
- Focus on inputs changes the border to the focus color. Switch and check use the 2px ring.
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
