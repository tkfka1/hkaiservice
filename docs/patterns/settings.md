# Pattern: settings and forms

Example: `examples/settings.html`.

## Structure

- A single column limited to readable width (`--hk-shell-prose-max`, 42rem): `<form class="hk-stack hk-prose-width">`. The form sits on the gray canvas, but the fields never do.
- Each group of fields is its own `.hk-panel` with an `<h2 class="hk-panel__title">`. The gray canvas between the panels separates the groups; do not add `<hr>` or other lines.
- Each field is `.hk-field` → `.hk-label` → control → `.hk-help` or `.hk-error-text`. The fields are gray fills, so they need the white panel behind them. The panel keeps 16px between fields.
- Radio groups use `<fieldset class="hk-fieldset"><legend>…</legend>`.
- Binary settings that apply immediately use `.hk-switch`; choices saved with the form use `.hk-check`.
- A setting whose control is not a switch (a segmented control, a select, swatches) is a row in `.hk-settings`: `.hk-setting` with the label and description on the left and the control on the right ([form.md](../components/form.md)).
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

## 화면 panel

Display settings (mode, text size, density, accent) are one panel of setting rows. They apply the moment the user picks one and are saved on this device, so they have no save button. `hk.js` wires the pickers from their `data-hk-*` attributes. Source: `examples/settings.html`.

```html
<section class="hk-panel" aria-labelledby="s-look">
  <h2 class="hk-panel__title" id="s-look">화면</h2>
  <div class="hk-settings">
    <div class="hk-setting">
      <span class="hk-setting__label" id="lbl-mode">모드</span>
      <fieldset class="hk-segmented hk-setting__control" aria-labelledby="lbl-mode">
        <label><input type="radio" name="mode" value="system" data-hk-mode checked>시스템</label>
        <label><input type="radio" name="mode" value="light" data-hk-mode>라이트</label>
        <label><input type="radio" name="mode" value="dark" data-hk-mode>다크</label>
      </fieldset>
    </div>
    <div class="hk-setting">
      <span class="hk-setting__label" id="lbl-size">글자 크기<span class="hk-setting__desc">이 기기에만 적용</span></span>
      <fieldset class="hk-segmented hk-setting__control" aria-labelledby="lbl-size">
        <label><input type="radio" name="text-size" value="sm" data-hk-text-size>작게</label>
        <label><input type="radio" name="text-size" value="md" data-hk-text-size checked>보통</label>
        <label><input type="radio" name="text-size" value="lg" data-hk-text-size>크게</label>
      </fieldset>
    </div>
    <div class="hk-setting">
      <span class="hk-setting__label" id="lbl-density">화면 밀도<span class="hk-setting__desc">촘촘하게 하면 한 화면에 더 많이 보입니다</span></span>
      <fieldset class="hk-segmented hk-setting__control" aria-labelledby="lbl-density">
        <label><input type="radio" name="density" value="comfortable" data-hk-density checked>넉넉하게</label>
        <label><input type="radio" name="density" value="compact" data-hk-density>촘촘하게</label>
      </fieldset>
    </div>
    <div class="hk-setting">
      <span class="hk-setting__label">테마 색</span>
      <fieldset class="hk-swatches">
        <legend class="hk-visually-hidden">테마 색</legend>
        <label class="hk-swatch" style="--_swatch: var(--hk-swatch-classic)"><input type="radio" name="accent" value="classic" data-hk-accent checked><span>클래식 블루</span></label>
        <label class="hk-swatch" style="--_swatch: var(--hk-swatch-sage)"><input type="radio" name="accent" value="sage" data-hk-accent><span>세이지</span></label>
        <!-- magenta, peri, mocha, graphite -->
      </fieldset>
    </div>
  </div>
  <p class="hk-help">바꾸면 바로 적용되고 이 브라우저에 저장됩니다.</p>
</section>
```

- Order: mode, text size, density, accent. One row each.
- Show where a setting applies in `__desc` (「이 기기에만 적용」), so users know it does not follow their account.
- The first radio of each group has `checked`; `hk.js` moves the check to the saved value on load.
- Text size, density and accent are explained in [theming.md](../theming.md).

## Rules

- Labels are always visible. Placeholders show an example, never the label. A field has no resting border, so without a label it is just a gray bar.
- Validate on submit or on blur, not on every keystroke. On submit errors, move focus to the first invalid field.
- Error text says what is wrong and how to fix it.
- Mark optional fields with `<span class="hk-label__optional">(선택)</span>`, not required fields with asterisks.
- After saving, confirm with `HK.toast("변경 사항을 저장했습니다.")`.
- Don't place a `.hk-field`, `.hk-check` or `.hk-switch` directly in `.hk-content` or `<form>`. Put it in a `.hk-panel`.
