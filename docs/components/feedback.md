# Feedback

Feedback components tell the user what state something is in: badge, banner, toast, empty state, skeleton, spinner, avatar and key cap.

## Use when / Don't use when

- Badge: a short status on an item. Not a button.
- Banner: a message about the page that stays until it is fixed. For a message that disappears, use `HK.toast`. For a decision, use a dialog ([overlays.md](overlays.md)).
- Toast: a one-line confirmation after an action. Not for errors the user must act on. Use a banner.
- Empty: a list, table or tab with no content yet. Not for a failed load. Use a banner.
- Skeleton and spinner: content is loading. Use a skeleton for a block, a spinner with text for a task.
- Avatar: a person. Kbd: a keyboard shortcut.

## Markup

Source: `examples/components.html` and `index.html`.

```html
<span class="hk-badge">기본</span>
<span class="hk-badge hk-badge--accent">새 기능</span>
<span class="hk-badge hk-badge--success"><span class="hk-badge__dot"></span>완료</span>
<span class="hk-badge hk-badge--warning"><span class="hk-badge__dot"></span>확인 필요</span>
<span class="hk-badge hk-badge--danger"><span class="hk-badge__dot"></span>실패</span>
<span class="hk-avatar" aria-hidden="true">김</span>
<span class="hk-text-ui">단축키 <kbd class="hk-kbd">Ctrl</kbd> + <kbd class="hk-kbd">K</kbd></span>

<div class="hk-banner hk-banner--danger" role="alert">
  <svg class="hk-icon" aria-hidden="true"><use href="#i-alert"/></svg>
  <div class="hk-banner__body"><p class="hk-banner__title">저장하지 못했습니다</p><p>네트워크 연결을 확인한 뒤 다시 시도해 주세요.</p></div>
</div>

<div class="hk-stack hk-gap-2" aria-hidden="true">
  <span class="hk-skeleton" style="inline-size: 40%"></span>
  <span class="hk-skeleton" style="inline-size: 90%"></span>
</div>
<p class="hk-msg__status"><span class="hk-spinner" aria-hidden="true"></span>문서를 분석하고 있습니다</p>

<div class="hk-empty">
  <svg class="hk-icon" aria-hidden="true"><use href="#i-search"/></svg>
  <h3 class="hk-empty__title">검색 결과가 없습니다</h3>
  <p class="hk-empty__desc">다른 검색어를 쓰거나 필터를 해제해 보세요.</p>
  <div class="hk-empty__actions"><button class="hk-btn" type="button">필터 해제</button></div>
</div>
```

```js
HK.toast("변경 사항을 저장했습니다.");
const remove = HK.toast("저장 중", { duration: 8000, closeLabel: "닫기" }); // remove() dismisses early
```

## Variants and states

- Badge: default, `--accent`, `--success`, `--warning`, `--danger`. `.hk-badge__dot` adds a dot.
- Banner: `--info`, `--success`, `--warning`, `--danger`, or no modifier. Parts: `__body`, `__title`.
- Toast options: `duration` in ms (default 5000), `closeLabel` (default "닫기"). It returns a function that removes the toast.
- Avatar: `.hk-avatar--sm` (24px) instead of 32px. It may contain an `<img>`.
- Empty: parts are a direct-child icon, `__title`, `__desc` and `__actions`. Say what will appear here and offer one action.

## Accessibility

- Status never relies on color. Badges and banners carry text, and banner icons are `aria-hidden`.
- Add `role="alert"` to a banner that appears after an action fails. Static banners need no role.
- `HK.toast` appends to one region with `role="status"` and `aria-live="polite"`. Text is inserted as plain text, not HTML. The timer pauses on hover and focus. The close button has an `aria-label` and is 44px on touch. Below 900px the region moves to the top.
- Toasts have no action button. Do not put the only way to recover in a toast.
- Hide a skeleton with `aria-hidden="true"` and say what loads in text, for example with a spinner and a sentence.
- Skeleton animation stops and the spinner slows under `prefers-reduced-motion`.
- Avatar is decorative. The person's name must appear in text next to it.
- Use `<kbd>` for each key. For other announcements, call `HK.announce(text)`.

## Incorrect / Correct

Status with color only:

```html
<span class="hk-badge hk-badge--danger"><span class="hk-badge__dot"></span></span>
```

```html
<span class="hk-badge hk-badge--danger"><span class="hk-badge__dot"></span>실패</span>
```

Error the user must act on, shown as a toast:

```js
HK.toast("문서를 읽지 못했습니다");
```

```html
<div class="hk-banner hk-banner--warning"><svg class="hk-icon" aria-hidden="true"><use href="#i-alert"/></svg><div class="hk-banner__body"><p class="hk-banner__title">문서 1개를 읽지 못했습니다</p><p>암호를 해제한 뒤 다시 올려 주세요.</p></div></div>
```

Spinner with no text:

```html
<span class="hk-spinner"></span>
```

```html
<p class="hk-msg__status"><span class="hk-spinner" aria-hidden="true"></span>문서를 분석하고 있습니다</p>
```

## Empty state rules

- The empty state replaces the content of its section; keep the section heading above it.
- Its title is one heading level below the enclosing heading (`<h2>` under the page `<h1>`, `<h3>` inside an `<h2>` section).
- Its action is a default `.hk-btn`, not primary, even when it repeats the page header's primary action.
