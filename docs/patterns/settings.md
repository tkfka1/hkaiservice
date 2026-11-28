# Pattern: settings and forms

Example: `examples/settings.html`.

## Structure

- A single column limited to readable width (`--hk-shell-prose-max`, 42rem): `<form class="hk-stack hk-prose-width">`. The form sits on the gray canvas, but the fields never do.
- Each group of fields is its own `.hk-panel` with an `<h2 class="hk-panel__title">`. The gray canvas between the panels separates the groups; do not add `<hr>` or other lines.
- Each field is `.hk-field` → `.hk-label` → control → `.hk-help` or `.hk-error-text`. The fields are gray fills, so they need the white panel behind them. The panel keeps 16px between fields.
- Radio groups use `<fieldset class="hk-fieldset"><legend>…</legend>`.
- Binary settings that apply immediately use `.hk-switch`; choices saved with the form use `.hk-check`.
- Destructive settings go last in their own panel, with a muted explanation and a `.hk-btn--danger` that opens a confirm `<dialog>`.
- Form actions at the end, on the canvas below the last panel: `.hk-btn--primary` 「변경 사항 저장」 + `.hk-btn--ghost` 「되돌리기」.

```html
<form class="hk-stack hk-prose-width" id="settings-form" novalidate>
  <section class="hk-panel" aria-labelledby="s-general">
    <h2 class="hk-panel__title" id="s-general">일반</h2>
    <div class="hk-field">
      <label class="hk-label" for="ws-email">알림 받을 이메일</label>
      <input class="hk-input" id="ws-email" name="email" type="email" autocomplete="email"
             aria-invalid="true" aria-describedby="ws-email-error">
      <p class="hk-error-text" id="ws-email-error">이메일 주소 형식이 아닙니다. 예: name@company.com</p>
    </div>
  </section>

  <section class="hk-panel" aria-labelledby="s-danger">
    <h2 class="hk-panel__title" id="s-danger">워크스페이스 삭제</h2>
    <p class="hk-text-muted hk-text-ui">프로젝트, 문서, 대화 기록이 모두 삭제되며 되돌릴 수 없습니다.</p>
    <div><button class="hk-btn hk-btn--danger" type="button" data-hk-dialog-open="delete-ws">워크스페이스 삭제</button></div>
  </section>

  <div class="hk-cluster">
    <button class="hk-btn hk-btn--primary" type="submit">변경 사항 저장</button>
    <button class="hk-btn hk-btn--ghost" type="reset">되돌리기</button>
  </div>
</form>
```

## Rules

- Labels are always visible. Placeholders show an example, never the label. A field has no resting border, so without a label it is just a gray bar.
- Validate on submit or on blur, not on every keystroke. On submit errors, move focus to the first invalid field.
- Error text says what is wrong and how to fix it.
- Mark optional fields with `<span class="hk-label__optional">(선택)</span>`, not required fields with asterisks.
- After saving, confirm with `HK.toast("변경 사항을 저장했습니다.")`.
- Don't place a `.hk-field`, `.hk-check` or `.hk-switch` directly in `.hk-content` or `<form>`. Put it in a `.hk-panel`.
