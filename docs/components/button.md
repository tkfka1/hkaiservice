# Button

A button runs one action in the current view.

## Use when / Don't use when

Use when the user saves, deletes, uploads, opens a dialog or submits a form.

Don't use when:

- The action moves to another page. Use a link in `.hk-nav__item` ([nav.md](nav.md)).
- The user turns a setting on or off. Use `.hk-switch` ([form.md](form.md)).
- The user switches between views. Use tabs ([tabs.md](tabs.md)).
- The user picks a suggestion or filter. Use `.hk-chip` ([chat.md](chat.md)).
- You want an outlined button. There is none. The default button is a gray filled shape; low-emphasis actions use `--ghost`.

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

`--lg` is defined in the CSS but no example page uses it:

```html
<button class="hk-btn hk-btn--primary hk-btn--lg" type="button">시작하기</button>
```

## Variants and states

| Class or attribute | Effect |
| --- | --- |
| `.hk-btn` | Default. Gray fill (`--hk-color-bg-control`), no border, 12px radius, 44px tall, label type (15px, weight 600). Hover and press use the darker emphasis fill. |
| `--primary` | Accent blue fill, white text. One per view. |
| `--danger` | Red fill, white text. Destructive action. |
| `--ghost` | No fill, no border, muted text. A gray fill appears on hover. Low-emphasis actions. |
| `--sm` | 36px tall, 8px radius, 12px side padding. |
| `--lg` | 52px tall, 17px text, 24px side padding. |
| `--icon` | Circle, 44px wide, no fill, muted icon, gray fill on hover. Needs `aria-label`. Combines with `--sm` (36px circle) and `--primary` (blue circle). |
| `--block` | Full width. |
| `disabled`, `aria-disabled="true"` | Gray fill and disabled text color. No hover. |
| `aria-pressed="true"` | Accent-subtle fill with accent text. For toggle buttons. |
| `aria-busy="true"` | Hides the label, shows a spinner, blocks pointer input. |

A pressed button scales to 98% for 120ms. Buttons never have a resting border or shadow.

`.hk-btn--danger-subtle` (red text on a light red fill) starts a destructive action from a page. The final confirm button inside the dialog is `.hk-btn--danger`.

## Accessibility

- Use `<button>`. Enter and Space work natively. Add `type="button"` unless the button submits a form.
- Focus shows a 2px ring from `base.css`. Do not remove it.
- Height is 44px (`--hk-size-control-md`), 36px for `--sm`, 52px for `--lg`. On `(pointer: coarse)` `--sm` becomes 44px, and `--icon.--sm` becomes 44px wide.
- Icon-only buttons need `aria-label`. Add `data-hk-tooltip` to show the same text on hover and keyboard focus. `hk.js` reads the label when the attribute is empty.
- `aria-busy` blocks the pointer only. Keyboard activation still works, so ignore repeat clicks in your handler.
- `hk.js` listens for clicks on `data-hk-dialog-open="<dialog id>"` and calls `showModal()`. It also handles `data-hk-action` values `nav-toggle`, `nav-close`, `chat-toggle`, `sheet-toggle`, `chat-jump` and `theme-toggle`.

## Incorrect / Correct

Outlined button (there is no `--outline`, and a border breaks the filled look):

```html
<button class="hk-btn hk-btn--outline" type="button" style="border: 1px solid #ccc">내보내기</button>
```

```html
<button class="hk-btn" type="button">내보내기</button>
```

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
