# Overlays

Overlays float above the page: a dialog for a decision, a menu for actions on one object, a tooltip for the name of an icon button.

## Use when / Don't use when

- Dialog: the user must confirm or complete a short step before going on, such as deleting a workspace. For a message that needs no decision, use a banner or `HK.toast` ([feedback.md](feedback.md)). For a long form, use a page.
- Menu: three or more actions for one object, opened from a button. For links to pages, use nav ([nav.md](nav.md)). For choosing a form value, use `.hk-select` ([form.md](form.md)).
- Tooltip: repeats the visible name of an icon button. For explanations, use `.hk-help` ([form.md](form.md)).

## Markup

Source: `examples/settings.html`, `examples/components.html` and `index.html`.

```html
<button class="hk-btn hk-btn--danger" type="button" data-hk-dialog-open="delete-ws">워크스페이스 삭제</button>
<dialog class="hk-dialog" id="delete-ws" aria-labelledby="dw-title" aria-describedby="dw-desc">
  <form method="dialog">
    <div class="hk-dialog__header">
      <h2 class="hk-dialog__title" id="dw-title">워크스페이스를 삭제할까요?</h2>
    </div>
    <div class="hk-dialog__body"><p id="dw-desc">「에이컴퍼니」의 프로젝트 12개와 모든 대화 기록이 삭제됩니다. 삭제한 뒤에는 되돌릴 수 없습니다.</p></div>
    <div class="hk-dialog__footer">
      <button class="hk-btn" value="cancel" autofocus>취소</button>
      <button class="hk-btn hk-btn--danger" value="delete">삭제</button>
    </div>
  </form>
</dialog>
```

Dialog with a form (from `examples/components.html`). Close and cancel buttons need `formnovalidate` so `required` fields do not block them. `.hk-dialog__body` stacks its children with a 16px gap; plain `<p>` text in it is muted.

```html
<dialog class="hk-dialog" id="invite" aria-labelledby="invite-title">
  <form method="dialog" id="invite-form">
    <div class="hk-dialog__header">
      <h2 class="hk-dialog__title" id="invite-title">팀원 초대</h2>
      <button class="hk-btn hk-btn--icon" value="cancel" formnovalidate aria-label="닫기"><svg class="hk-icon" aria-hidden="true"><use href="#i-x"/></svg></button>
    </div>
    <div class="hk-dialog__body">
      <p>초대받은 사람은 메일의 링크로 7일 안에 참여할 수 있습니다.</p>
      <div class="hk-field">
        <label class="hk-label" for="invite-email">이메일</label>
        <input class="hk-input" id="invite-email" name="email" type="email" required autocomplete="email">
      </div>
    </div>
    <div class="hk-dialog__footer">
      <button class="hk-btn" value="cancel" formnovalidate>취소</button>
      <button class="hk-btn hk-btn--primary" value="invite">초대 보내기</button>
    </div>
  </form>
</dialog>
<script>
  const d = document.getElementById("invite");
  d.addEventListener("close", () => {
    if (d.returnValue === "invite") HK.toast("초대 메일을 보냈습니다.");
    document.getElementById("invite-form").reset();
  });
</script>
```

If sending fails, keep the dialog open and show a `.hk-banner--danger` at the top of `.hk-dialog__body`.

Confirm dialogs have no close icon: 「취소」 closes them. Form dialogs may keep the icon.

Below 600px wide, dialogs open as a bottom sheet (full width, buttons within thumb reach, safe-area padding). No markup change is needed.

Place every `<dialog>` after `.hk-shell`, as a direct child of `<body>`. A dialog is its own view: it may have one primary button even if the page has one too. Destructive actions started from a menu still open a confirm dialog with a `.hk-btn--danger` action.

```html
<button class="hk-btn" type="button" popovertarget="demo-menu" aria-haspopup="menu" aria-expanded="false">메뉴 열기<svg class="hk-icon hk-icon--sm" aria-hidden="true"><use href="#i-chevron-down"/></svg></button>
<div class="hk-menu" id="demo-menu" popover role="menu" aria-label="예시 메뉴">
  <button class="hk-menu__item" type="button" role="menuitem"><svg class="hk-icon hk-icon--sm" aria-hidden="true"><use href="#i-copy"/></svg>복제</button>
  <button class="hk-menu__item hk-menu__item--danger" type="button" role="menuitem" data-hk-dialog-open="delete-dialog">프로젝트 삭제</button>
</div>
```

Menu with a label, a separator, radio items, a checkbox item and descriptions (from `examples/workbench.html`):

```html
<button class="hk-btn hk-btn--icon hk-btn--sm" type="button" popovertarget="detail-menu" aria-haspopup="menu" aria-expanded="false" aria-label="더 보기"><svg class="hk-icon" aria-hidden="true"><use href="#i-more"/></svg></button>
<div class="hk-menu" id="detail-menu" popover role="menu" aria-label="에이전트 작업">
  <div class="hk-menu__label">권한 모드</div>
  <button class="hk-menu__item" type="button" role="menuitemradio" data-group="mode" aria-checked="true">항상 묻기<span class="hk-menu__desc">도구를 처음 쓸 때 물어봅니다</span></button>
  <button class="hk-menu__item" type="button" role="menuitemradio" data-group="mode" aria-checked="false">편집 자동 허용<span class="hk-menu__desc">파일 편집은 묻지 않습니다</span></button>
  <div class="hk-menu__sep" role="separator"></div>
  <button class="hk-menu__item" type="button" role="menuitemcheckbox" aria-checked="false">완료 알림</button>
  <button class="hk-menu__item" type="button" role="menuitem">작업 멈추기</button>
  <button class="hk-menu__item hk-menu__item--danger" type="button" role="menuitem">보관하기</button>
</div>
```

```html
<button class="hk-btn hk-btn--icon" type="button" aria-label="검색" data-hk-tooltip><svg class="hk-icon" aria-hidden="true"><use href="#i-search"/></svg></button>
```

## Variants and states

- Dialog parts: `__header`, `__title`, `__body`, `__footer`. The dialog is white with a 24px radius, no border and the overlay shadow. Width is at most 30rem (480px), or the viewport minus 32px. The title is heading type (20px, bold), the body text is 17px, and the body scrolls.
- Footer buttons share the width equally (a grid of equal columns) and are 52px tall with 17px text. Use two buttons, cancel first. Do not add `--block` or `--sm`.
- Close the dialog with a `<form method="dialog">` button. Its `value` becomes `dialog.returnValue`. Read it in the `close` event.
- Menu: a white popover with a 20px radius, 8px padding, at least 13rem wide, with the overlay shadow. Items are 44px tall with a 12px radius and 17px text. Hover and keyboard focus show a gray fill. `.hk-menu__item--danger` marks destructive items. A menu item can carry `data-hk-dialog-open`.
- Menu extras:
  - `.hk-menu__label`: a small muted heading for a group of items. It is not focusable.
  - `.hk-menu__sep`: a 1px line between groups. Give it `role="separator"`.
  - `role="menuitemradio"` with `aria-checked` and `data-group="name"`: one choice per group. A click sets `aria-checked="true"` on the item and `"false"` on the other items with the same `data-group`, then closes the menu. Groups are separate, so one menu can hold several. A checked item shows a check mark, and every radio and checkbox item has extra start padding so the labels line up.
  - `role="menuitemcheckbox"` with `aria-checked`: a click toggles it and the menu stays open, so the user can change several. Close it with Esc or a click outside.
  - `.hk-menu__desc`: a second muted line inside an item (caption size). The item wraps to two lines.
  - Radio and checkbox items only change `aria-checked`. Your code listens for the click and applies the choice, and updates any label that shows it (for example the `<b>` in `.hk-composer__status`).
- Menu position: `hk.js` sets it each time the menu opens. The menu's right edge lines up with the invoker's right edge, it sits 8px from the invoker, and it stays 8px inside the viewport. It opens below the invoker, or above if there is more room above and the menu does not fit below. Its `max-height` is the free space (at least 120px) and it scrolls. While it is open, it follows the invoker on scroll and resize.
- Below 640px wide, a menu opens as a bottom sheet: fixed to the bottom with 8px side margins, at most 70% of the screen height, a 24px radius, bottom safe-area padding and items 52px tall. `hk.js` stops positioning it. No markup change is needed.
- Tooltip: a dark (`--hk-color-bg-inverse`) 8px-radius label in 13px text, at most 16rem wide. `data-hk-tooltip="text"` shows the text. An empty attribute shows `aria-label`. `hk.js` creates the `.hk-tooltip` element. Do not write it yourself.

## Accessibility

- Dialog: `hk.js` calls `showModal()` and focuses the dialog itself, so no button gets a focus ring the user did not choose. If you open a dialog from your own code, call `HK.openDialog(el)`. Put `autofocus` on a field to focus it instead. The browser traps focus, makes the page inert, closes on Escape and returns focus to the button. `hk.js` also closes with `"cancel"` on a click on the backdrop. The handler is delegated, so dialogs added later work too.
- Name the dialog with `aria-labelledby` and describe it with `aria-describedby`. Put `autofocus` on the safe button. In a destructive dialog that is "취소".
- Dialog footer buttons repeat the action: "취소" and "삭제".
- Menu: the invoker has `popovertarget` and `aria-haspopup="menu"`. `hk.js` keeps `aria-expanded` current, places the menu under the invoker (above it if there is no room) and moves focus to the first item.
- Menu keys: ArrowDown and ArrowUp move with wrap, Home and End jump, Escape and outside click close (native popover), a click on an item closes it. A `menuitemcheckbox` is the exception: it toggles and keeps the menu open. One invoker per menu. Menus added after page load (new list rows) are wired on the next animation frame by the observer. Call `HK.initMenus(container)` to wire them at once.
- When the menu opens, focus goes to the checked radio or checkbox item if there is one, and to the first item if not. Radio and checkbox items need `aria-checked` on every item, `"true"` or `"false"`.
- A menu with radio items needs a name (`aria-label`). Give each group a `.hk-menu__label` so the choices make sense.
- Menu items are 44px tall on every pointer.
- Tooltip: shown after 400ms of hover, at once on keyboard focus-visible. Hidden on pointer out, blur and scroll. The element is `aria-hidden`, and it is only set up when the device supports hover. Touch users get no tooltip.
- A tooltip is never the only name. The control needs `aria-label` or visible text.

## Incorrect / Correct

A mode choice built from plain items, with the current value shown only by text color:

```html
<button class="hk-menu__item" type="button" role="menuitem" style="color: blue">항상 묻기</button>
<button class="hk-menu__item" type="button" role="menuitem">편집 자동 허용</button>
```

```html
<button class="hk-menu__item" type="button" role="menuitemradio" data-group="mode" aria-checked="true">항상 묻기</button>
<button class="hk-menu__item" type="button" role="menuitemradio" data-group="mode" aria-checked="false">편집 자동 허용</button>
```

Generic dialog buttons:

```html
<button class="hk-btn" value="cancel">아니오</button>
<button class="hk-btn hk-btn--danger" value="ok">확인</button>
```

```html
<button class="hk-btn" value="cancel" autofocus>취소</button>
<button class="hk-btn hk-btn--danger" value="delete">삭제</button>
```

Tooltip as the only label:

```html
<button class="hk-btn hk-btn--icon" type="button" data-hk-tooltip="검색"><svg class="hk-icon"><use href="#i-search"/></svg></button>
```

```html
<button class="hk-btn hk-btn--icon" type="button" aria-label="검색" data-hk-tooltip><svg class="hk-icon" aria-hidden="true"><use href="#i-search"/></svg></button>
```

Hand-made dialog instead of the native element:

```html
<div class="hk-dialog" role="dialog">...</div>
```

```html
<dialog class="hk-dialog" id="d1" aria-labelledby="d1-title">...</dialog>
```
