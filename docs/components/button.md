# Button

A button runs one action in the current view.

## Use when / Don't use when

Use when the user saves, deletes, uploads, opens a dialog or submits a form.

Don't use when:

- The action moves to another page. Use a link in `.hk-nav__item` ([nav.md](nav.md)).
- The user turns a setting on or off. Use `.hk-switch` ([form.md](form.md)).
- The user switches between views. Use tabs ([tabs.md](tabs.md)).
- The user picks a suggestion or filter. Use `.hk-chip` ([chat.md](chat.md)).

## Markup

Source: `examples/components.html`. Icons come from the inline sprite in `examples/icons.svg`.

```html
<button class="hk-btn hk-btn--primary" type="button">변경 사항 저장</button>
<button class="hk-btn" type="button">취소</button>
<button class="hk-btn hk-btn--ghost" type="button">더 보기</button>
<button class="hk-btn hk-btn--danger" type="button">삭제</button>
<button class="hk-btn hk-btn--sm" type="button"><svg class="hk-icon hk-icon--sm" aria-hidden="true"><use href="#i-plus"/></svg>작은 버튼</button>
<button class="hk-btn hk-btn--icon" type="button" aria-label="검색" data-hk-tooltip><svg class="hk-icon" aria-hidden="true"><use href="#i-search"/></svg></button>
<button class="hk-btn hk-btn--icon hk-btn--primary" type="button" aria-label="보내기" data-hk-tooltip><svg class="hk-icon" aria-hidden="true"><use href="#i-arrow-up"/></svg></button>
<button class="hk-btn hk-btn--primary" type="button" aria-busy="true">저장 중</button>
<button class="hk-btn" type="button" aria-pressed="true">눌린 상태</button>
<button class="hk-btn" type="button" disabled>비활성</button>
<button class="hk-btn hk-btn--danger" type="button" data-hk-dialog-open="delete-ws">워크스페이스 삭제</button>
```

## Variants and states

| Class or attribute | Effect |
| --- | --- |
| `.hk-btn` | Default. Surface fill, strong border. |
| `--primary` | Accent fill. One per view. |
| `--danger` | Destructive action. |
| `--ghost` | No fill, no border. Low-emphasis actions. |
| `--sm` | 32px tall instead of 40px. |
| `--icon` | Square, no border, muted icon. Needs `aria-label`. Combines with `--sm` and `--primary`. |
| `--block` | Full width. |
| `disabled`, `aria-disabled="true"` | Muted fill and text. No hover. |
| `aria-pressed="true"` | Emphasis fill. For toggle buttons. |
| `aria-busy="true"` | Hides the label, shows a spinner, blocks pointer input. |

## Accessibility

- Use `<button>`. Enter and Space work natively. Add `type="button"` unless the button submits a form.
- Focus shows a 2px ring from `base.css`. Do not remove it.
- Height is 40px (`--hk-size-control-md`), 32px for `--sm`. On `(pointer: coarse)` both become 44px, and `--icon` becomes 44px wide.
- Icon-only buttons need `aria-label`. Add `data-hk-tooltip` to show the same text on hover and keyboard focus. `hk.js` reads the label when the attribute is empty.
- `aria-busy` blocks the pointer only. Keyboard activation still works, so ignore repeat clicks in your handler.
- `hk.js` listens for clicks on `data-hk-dialog-open="<dialog id>"` and calls `showModal()`. It also handles `data-hk-action` values `nav-toggle`, `nav-close`, `chat-toggle`, `sheet-toggle`, `chat-jump` and `theme-toggle`.

## Incorrect / Correct

Icon button without a name:

```html
<button class="hk-btn hk-btn--icon" type="button"><svg class="hk-icon"><use href="#i-search"/></svg></button>
```

```html
<button class="hk-btn hk-btn--icon" type="button" aria-label="검색" data-hk-tooltip><svg class="hk-icon" aria-hidden="true"><use href="#i-search"/></svg></button>
```

Generic label instead of a verb:

```html
<button class="hk-btn hk-btn--primary" type="button">확인</button>
```

```html
<button class="hk-btn hk-btn--primary" type="button">변경 사항 저장</button>
```

Emoji (shown as an HTML entity) instead of an SVG icon:

```html
<button class="hk-btn" type="button">&#128269; 검색</button>
```

```html
<button class="hk-btn" type="button"><svg class="hk-icon hk-icon--sm" aria-hidden="true"><use href="#i-search"/></svg>검색</button>
```

Two primary buttons in one view:

```html
<button class="hk-btn hk-btn--primary" type="button">저장</button>
<button class="hk-btn hk-btn--primary" type="button">내보내기</button>
```

```html
<button class="hk-btn hk-btn--primary" type="button">변경 사항 저장</button>
<button class="hk-btn" type="button">내보내기</button>
```
