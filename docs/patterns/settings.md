# Pattern: settings and forms

Example: `examples/settings.html`.

## Structure

- A single column limited to readable width: `<form class="hk-stack hk-gap-8 hk-prose-width">`.
- Group fields in `.hk-section` blocks with an `<h2>`, separated by `<hr>`.
- Each field is `.hk-field` → `.hk-label` → control → `.hk-help` or `.hk-error-text`.
- Radio groups use `<fieldset class="hk-fieldset"><legend>…</legend>`.
- Binary settings that apply immediately use `.hk-switch`; choices saved with the form use `.hk-check`.
- Destructive settings go last in their own section with a `.hk-btn--danger` that opens a confirm `<dialog>`.
- Form actions at the end: `.hk-btn--primary` 「변경 사항 저장」 + `.hk-btn--ghost` 「되돌리기」.

```html
<div class="hk-field">
  <label class="hk-label" for="ws-email">알림 받을 이메일</label>
  <input class="hk-input" id="ws-email" type="email" autocomplete="email"
         aria-invalid="true" aria-describedby="ws-email-error">
  <p class="hk-error-text" id="ws-email-error">이메일 주소 형식이 아닙니다. 예: name@company.com</p>
</div>
```

## Rules

- Labels are always visible. Placeholders show an example, never the label.
- Validate on submit or on blur, not on every keystroke. On submit errors, move focus to the first invalid field.
- Error text says what is wrong and how to fix it.
- Mark optional fields with `<span class="hk-label__optional">(선택)</span>`, not required fields with asterisks.
- After saving, confirm with `HK.toast("변경 사항을 저장했습니다.")`.
