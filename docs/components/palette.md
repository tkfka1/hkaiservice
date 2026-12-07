# Command palette and shortcuts

The command palette is a search dialog opened with ⌘K (Ctrl+K elsewhere). The user types, moves through the results with the arrow keys and presses Enter. `HK.shortcuts` registers the page's other keyboard shortcuts and builds the 「단축키」 list.

## Use when / Don't use when

Use when a tool has many objects (agents, tickets, files) or commands, and the user wants to jump to one without leaving the keyboard. Add shortcuts for the few actions a power user repeats: search, help, close.

Don't use when:

- The page has a handful of items. A visible list or `.hk-select` is enough ([form.md](form.md)).
- You need a search field for a list on the page. Use `.hk-input` in `.hk-toolbar` ([form.md](form.md)).
- You need a short menu of actions on one object. Use `.hk-menu` ([overlays.md](overlays.md)).
- The shortcut is the only way to do something. Every action also needs a visible control, because touch screens have no keyboard.

## Markup

Source: `examples/workbench.html` and `examples/workbench.js`. Put the dialog after `.hk-shell`, as a direct child of `<body>`.

```html
<button class="hk-btn hk-btn--ghost hk-btn--sm hk-kbd-hint" type="button" data-hk-action="palette-open" aria-label="에이전트 찾기"><kbd class="hk-kbd" data-hk-mod></kbd><kbd class="hk-kbd">K</kbd></button>

<dialog class="hk-palette" data-hk-palette aria-label="에이전트 찾기">
  <div class="hk-palette__search">
    <svg class="hk-icon" aria-hidden="true"><use href="#i-search"/></svg>
    <input class="hk-palette__input" type="text" placeholder="에이전트 찾기" aria-label="에이전트 찾기">
  </div>
  <ul class="hk-palette__list" role="listbox" aria-label="결과" data-hk-filter>
    <li class="hk-palette__item" role="option" data-agent="a1"><span class="hk-palette__title">결제 모듈 리팩터링</span><span class="hk-badge" data-status="running">실행 중</span><span class="hk-palette__meta">맥북</span><span class="hk-palette__snippet">메모: 금요일 배포 전 끝내기</span></li>
    <li class="hk-palette__item" role="option" data-agent="a4"><span class="hk-palette__title">배포 스크립트 정리</span><span class="hk-badge" data-status="error">오류</span><span class="hk-palette__meta">맥북</span></li>
  </ul>
  <p class="hk-palette__empty" hidden>찾는 에이전트가 없습니다</p>
  <div class="hk-palette__foot"><span><kbd class="hk-kbd">↑</kbd> <kbd class="hk-kbd">↓</kbd> 이동</span><span><kbd class="hk-kbd">Enter</kbd> 열기</span><span><kbd class="hk-kbd">Esc</kbd> 닫기</span></div>
</dialog>
```

The palette does not act on a result. Your code listens for the click on an option (Enter fires the same click) and does the work:

```js
document.addEventListener("click", (e) => {
  const opt = e.target.closest('.hk-palette [role="option"]');
  if (opt) openAgent(opt.dataset.agent, { newTab: e.shiftKey });
});
```

Shortcuts:

```js
const off = HK.shortcuts.add({ key: "/", label: "목록 검색", run: () => search.focus() });
HK.shortcuts.add({ key: "Escape", label: "상세 닫기", run: () => HK.closeDetail() });
HK.shortcuts.add({ key: "n", label: "새 에이전트", run: () => newAgent() });
off(); // remove the first one
```

## Variants and states

Palette parts:

- `.hk-palette`: a `<dialog>` 40rem wide (the viewport minus 32px on a narrow screen), up to 32rem tall, 12vh below the top. It has a 24px radius and the overlay shadow. Below 600px it moves to the top and the footer is hidden.
- `__search`: the row with a search icon and the input. `__input` is the text field. It has no border.
- `__list` (`role="listbox"`) and `__item` (`role="option"`): the results. The active item has an accent-subtle fill and `aria-selected="true"`.
- `__title` fills the row and is cut with an ellipsis. `__meta` is a muted caption on the right. `__snippet` is a muted caption on its own line below, for a memo or a match.
- `__empty`: shown in place of the list when a filter matches nothing. It starts `hidden`.
- `__foot`: a row of key hints.

Attributes:

- `data-hk-palette` (or `data-hk-palette="mod+k"`) on the dialog registers ⌘K (Ctrl+K elsewhere) to open and close it, with the dialog's `aria-label` as the shortcut label (「찾기」 if there is none). The shortcut also works while the user is typing in a field. Any other value of the attribute registers no shortcut.
- `data-hk-filter` on the list: `hk.js` hides options whose text does not contain the typed text (case-insensitive, `hidden` attribute) and shows `__empty` when none are left. The text includes `__meta` and `__snippet`, so a memo is searchable. Without it, the list is yours to render.
- `data-hk-keep-open` on the dialog: choosing an option does not close it.
- `data-hk-action="palette-open"` on any button opens the first palette on the page. Add `data-hk-target="dialog-id"` to open a specific one. `HK.openPalette(dialogEl)` does the same from code.
- `.hk-kbd-hint`: put it on a button that shows the shortcut. It is hidden on touch screens (`pointer: coarse`), so the button needs an `aria-label`. `<kbd data-hk-mod></kbd>` is filled by `hk.js` with ⌘ on Mac, iPhone and iPad and with Ctrl elsewhere. Do not write the key yourself.

Keys in the palette:

- Focus stays in the input. ArrowDown and ArrowUp move the active option, with wrap. The first option is active when the palette opens and after each change of the text.
- Enter clicks the active option. Shift+Enter does the same with `shiftKey` set, so you can open in a new place. Enter while a Korean IME is composing is ignored.
- Moving the pointer over an option makes it active. A click on an option closes the palette.
- Esc closes it (native dialog). The palette is not `.hk-dialog`, so a click on the backdrop does not close it. On touch screens, add a visible close button (`<form method="dialog">`).
- Closing clears the text and resets the filter.

### Shortcuts

`HK.shortcuts.add({ key, mod, alt, shift, global, label, run })` returns a function that removes the shortcut.

| Field | Meaning |
| --- | --- |
| `key` | `"k"`, `"/"`, `"?"`, `"Escape"`. Letters match in either case. |
| `mod` | `true`: Ctrl, or ⌘ on Mac. When it is not set, a pressed Ctrl or ⌘ does not match. |
| `alt` | `true`: Alt (⌥ on Mac). It must match exactly. On a Mac, Option changes the typed character, so prefer `mod` or a plain key. |
| `shift` | `true` or `false` to require or forbid Shift. Leave it out to ignore Shift (needed for `?`). |
| `global` | `true`: also runs while the user types in a field. |
| `label` | Text shown in the shortcut dialog. A shortcut with no `label` is not listed. |
| `run(event)` | The action. `hk.js` calls `preventDefault()` first. |

Guards, so shortcuts do not get in the way:

- Typing guard: a shortcut without `mod` and without `global` is skipped while focus is in an `input`, `textarea`, `select` or editable element. So `/` and Esc do not fire while the user writes.
- Overlay guard: while a modal dialog, an open menu or the drawer is open, shortcuts without `mod` are skipped. Dialogs and menus use their own keys. Shortcuts with `mod` (such as ⌘K) still run.
- Shortcuts are skipped during IME composition and when another handler already called `preventDefault()`.
- `?` opens the shortcut dialog automatically once at least one other shortcut has a `label`. It lists every labeled shortcut with `<kbd>` keys (`HK.shortcuts.label(def)` returns the key names). `HK.shortcuts.show()` and `data-hk-action="shortcuts-open"` open it too. `hk.js` creates the dialog (`#hk-shortcuts`). Do not write it yourself. `HK.shortcuts.list()` returns the registered shortcuts.

### Esc ladder

One Esc closes one layer, from the top:

1. A menu or a dialog (including the palette and the shortcut dialog). The browser closes it.
2. The drawer (medium and compact).
3. The expanded chat sheet (compact), when focus is inside the chat.
4. The app's own layer, for example the detail pane: `HK.shortcuts.add({ key: "Escape", label: "상세 닫기", run: () => HK.closeDetail() })`.

Steps 1 to 3 are done for you. Because they take the key first, your Esc shortcut never closes the detail while a menu or the drawer is still open. Because of the typing guard, it also does not run while the user is typing in the composer.

## Accessibility

- The palette is a modal `<dialog>`. `hk.js` opens it with `showModal()`, so the page behind it is inert, focus stays inside and returns to the opener on close. Name it with `aria-label` or `aria-labelledby`.
- `hk.js` sets the input to `role="combobox"` with `aria-controls`, `aria-expanded`, `aria-autocomplete="list"` and a live `aria-activedescendant`. Focus stays in the input while the options change.
- Every option has `role="option"`. The visible text of the option is its name. Put the status in text (a badge), not color alone.
- Give the input and the list an `aria-label`.
- A shortcut is a convenience, never the only way. Show the same action as a button, and show the key in its hint with `<kbd>`.
- Do not use a bare letter as a shortcut without the typing guard. The default guard exists so a user can type that letter in a field.
- Key hints are hidden on touch screens. The button still works.

## Incorrect / Correct

Own listener for ⌘K that ignores typing, IME and open dialogs:

```js
document.addEventListener("keydown", (e) => { if (e.key === "k" && e.metaKey) openSearch(); });
```

```html
<dialog class="hk-palette" data-hk-palette aria-label="에이전트 찾기">…</dialog>
```

Shortcut that fires while the user types:

```js
document.addEventListener("keydown", (e) => { if (e.key === "/") search.focus(); });
```

```js
HK.shortcuts.add({ key: "/", label: "목록 검색", run: () => search.focus() });
```

Modifier written by hand:

```html
<kbd class="hk-kbd">⌘</kbd><kbd class="hk-kbd">K</kbd>
```

```html
<kbd class="hk-kbd" data-hk-mod></kbd><kbd class="hk-kbd">K</kbd>
```

Options without roles:

```html
<ul class="hk-palette__list"><li class="hk-palette__item">결제 모듈 리팩터링</li></ul>
```

```html
<ul class="hk-palette__list" role="listbox" aria-label="결과" data-hk-filter><li class="hk-palette__item" role="option">결제 모듈 리팩터링</li></ul>
```

Hand-made shortcut help:

```html
<dialog class="hk-dialog">… / 검색, Esc 닫기 …</dialog>
```

```js
HK.shortcuts.add({ key: "/", label: "목록 검색", run: () => search.focus() }); // "?" lists it
```
