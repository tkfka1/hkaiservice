# Feedback

Feedback components tell the user what state something is in: badge, status dot, meter, banner, toast, empty state, skeleton, spinner, avatar and key cap.

## Use when / Don't use when

- Badge: a short status on an item. Not a button.
- Banner: a message about the page that stays until it is fixed. For a message that disappears, use `HK.toast`. For a decision, use a dialog ([overlays.md](overlays.md)).
- Toast: a one-line confirmation after an action. Not for errors the user must act on. Use a banner.
- Empty: a list, table or tab with no content yet. Not for a failed load. Use a banner.
- Skeleton and spinner: content is loading. Use a skeleton for a block, a spinner with text for a task.
- Dot: the status of a live object next to its text label (running, attention, error, idle, success). Not a button, and never the only signal.
- Meter: how much of a limit is used (context, quota, disk). Not for task progress with an end. Use a spinner with text.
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

<span class="hk-dot" data-status="running" aria-hidden="true"></span>실행 중
<span class="hk-badge" data-status="attention">확인 필요</span>

<div class="hk-stack hk-gap-2">
  <span class="hk-text-ui">컨텍스트 사용량 72%</span>
  <span class="hk-meter" style="--_v: 72" role="meter" aria-label="컨텍스트 사용량" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72"></span>
  <span class="hk-meter" style="--_v: 91" data-level="bad" role="meter" aria-label="월 사용량" aria-valuemin="0" aria-valuemax="100" aria-valuenow="91"></span>
</div>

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
  <h3 class="hk-empty__title">결과 없음</h3>
  <div class="hk-empty__actions"><button class="hk-btn" type="button">필터 해제</button></div>
</div>
```

```js
HK.toast("변경 사항을 저장했습니다.");
const remove = HK.toast("저장 중", { duration: 8000, closeLabel: "닫기" }); // remove() dismisses early

// Optimistic change with undo: apply it now, offer the way back.
HK.toast("대화 1개를 보관했습니다", { action: { label: "실행 취소", onClick: restore } });
```

## Variants and states

- Badge: default (gray fill, muted text), `--accent`, `--success`, `--warning`, `--danger` (each a subtle tint with colored text). 24px tall, 8px radius, 13px text at weight 600, no border. `.hk-badge__dot` adds a 6px dot.
- Banner: `--info`, `--success`, `--warning`, `--danger`, or no modifier. No border, 20px radius, 16px 20px padding. With no modifier it is white; each modifier fills it with the subtle tint and colors the icon. Parts: `__body`, `__title` (17px, weight 600). A banner is its own container, so it can sit directly on the canvas.
- Toast: a dark pill (`--hk-color-bg-inverse`) with a 20px radius, 17px text at weight 600 and the overlay shadow. Options: `duration` in ms (default 5000), `closeLabel` (default "닫기"), `action` (`{ label, onClick }`: one underlined text button for undo). It returns a function that removes the toast.
- Dot: `.hk-dot` is an 8px mark. Its color and shape come from `data-status` on the dot or on any ancestor, so the status reads without color: `idle` hollow ring (gray), `running` bullseye (accent, pulses), `success` filled circle (success), `attention` triangle (warning), `error` diamond (danger). With no status it is a gray circle. The pulse stops under `prefers-reduced-motion`. Always put the text label next to it (실행 중, 확인 필요, 오류, 대기, 완료). Labels and the full vocabulary are in [object-card.md](object-card.md).
- Status badge: `.hk-badge[data-status]` puts the same 8px shape before the text and tints the badge for `running`, `attention`, `error` and `success`. `idle` stays the default gray badge with its ring. Use it instead of the `--accent`, `--success`, `--warning` and `--danger` modifiers when the badge shows the state of a live object.
- Where to put status: in tables, lists and cards use the dot or badge with a label. In a large area (a banner or a result) use an icon with the name. Never show severity with color alone.
- Meter: `.hk-meter` is a 6px track with a rounded fill. Set the fill with `--_v`, a number from 0 to 100 (a percent, no unit), in `style`: `style="--_v: 72"`. The fill is accent. A meter is not a status, so show the number next to it. `data-level="warn"` makes it warning-colored and `data-level="bad"` makes it danger-colored. You choose the thresholds (for example warn at 70 and bad at 90). The fill does not animate.
- Avatar: a 40px circle with an accent-subtle fill. `.hk-avatar--sm` is 28px. It may contain an `<img>`.
- Kbd: gray fill, 8px radius, small monospace text.
- Skeleton: gray bars (1em tall, 8px radius) that pulse. Spinner: 18px ring, gray with an accent arc.
- Empty: parts are a direct-child icon (in a 56px gray circle), `__title` (heading type), `__desc` (17px, muted, at most 26rem wide) and `__actions`. It has 48px of vertical padding. Say what will appear here and offer one action. Add `.hk-panel` to the same element (`<div class="hk-empty hk-panel">`) to give a page-level empty state its white surface, as the history tab in `index.html` does.

## Accessibility

- Status never relies on color. Badges and banners carry text, and banner icons are `aria-hidden`.
- Add `role="alert"` to a banner that appears after an action fails. Static banners need no role.
- `HK.toast` appends to one region with `role="status"` and `aria-live="polite"`. Text is inserted as plain text, not HTML. The timer pauses on hover and focus. The close button has an `aria-label` and is 44px on touch. Below 900px the region moves to the top.
- A toast may have one action, `HK.toast(text, { action: { label: "실행 취소", onClick } })`. The button (`.hk-toast__action`) is a real `<button>`, 44px on touch, and closes the toast. Undo is the only action to put there. Never make the toast the only way to recover something.
- Hide a skeleton with `aria-hidden="true"` and say what loads in text, for example with a spinner and a sentence.
- Skeleton and spinner animations stop under `prefers-reduced-motion`.
- A dot is `aria-hidden="true"` and sits next to its text label (「실행 중」). A dot alone tells a screen reader nothing.
- A meter carries a text value next to it (「72%」), and the level color is never the only signal. Add `role="meter"` with `aria-label`, `aria-valuemin`, `aria-valuemax` and `aria-valuenow`, and keep `aria-valuenow` in step with `--_v`.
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

Dot without text, and a meter that shows only color:

```html
<span class="hk-dot" data-status="error"></span>
<span class="hk-meter" style="--_v: 95" data-level="bad"></span>
```

```html
<span class="hk-dot" data-status="error" aria-hidden="true"></span>오류
<p class="hk-text-ui">월 사용량 95%</p>
<span class="hk-meter" style="--_v: 95" data-level="bad" role="meter" aria-label="월 사용량" aria-valuemin="0" aria-valuemax="100" aria-valuenow="95"></span>
```

Spinner with no text:

```html
<span class="hk-spinner"></span>
```

```html
<p class="hk-msg__status"><span class="hk-spinner" aria-hidden="true"></span>문서를 분석하고 있습니다</p>
```

## Empty state rules

- An empty state has the action that fills it or clears it (a button). Never leave a dead end. For an empty list use the icon and the button only; for a search with no result add a two-word title (「결과 없음」). `.hk-empty__desc` exists for rare cases and should stay empty. See [copy.md](../patterns/copy.md).
- The empty state replaces the content of its section. Inside a panel, keep the panel title above it. On a page with no panel around it, use `.hk-empty.hk-panel`.
- Its title is one heading level below the enclosing heading (`<h2>` under the page `<h1>`, `<h3>` inside a panel with an `<h2>` title). When the empty state is the whole section (`.hk-empty.hk-panel`), the title is the section's `<h2>`.
- Its action is a default `.hk-btn`, not primary, even when it repeats the page header's primary action.

## Class reference

- Banner variants: `.hk-banner--info`, `.hk-banner--success`, `.hk-banner--warning`, `.hk-banner--danger`.
- Toasts are created by `HK.toast()`: each is a `.hk-toast` inside one `.hk-toast-region` (a polite live region). Don't write this markup yourself.

