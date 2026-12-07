# Chat

Chat components make up the conversation in the assistant pane: messages, formatted answers, tool steps, citations, suggestions and the composer.

## Use when / Don't use when

Use inside `.hk-chat` (the right pane, or the bottom sheet below 900px) for everything the assistant says and the user types. The pane is a floating white card (24px radius, 384px wide, 336px between 900px and 1199px, inset 12px from the top, right and bottom edges). Content inside it needs no panel. The same components make up an agent's conversation in the detail pane (`.hk-detail__body`, see [shell.md](../shell.md#detail-variant) and [workbench.md](../patterns/workbench.md)).

Don't use when:

- You show a one-off notice about the page. Use a banner or `HK.toast` ([feedback.md](feedback.md)).
- You need a text field in a form. Use `.hk-input` or `.hk-textarea` ([form.md](form.md)).
- You want assistant output in the main area. The shell has one chat surface only. See `DESIGN.md`.

## Markup

Source: `index.html` and `examples/components.html`. Wrap the log in `.hk-chat` as in `examples/starter.html`.

```html
<div class="hk-chat__log" id="chat-log" role="log" aria-label="대화 내용" data-hk-chat-log tabindex="0">
  <article class="hk-msg hk-msg--user" aria-label="내 메시지"><div class="hk-msg__body">회의록을 표로 정리해줘</div></article>
  <details class="hk-tool" data-status="success">
    <summary><svg class="hk-icon hk-tool__icon" aria-hidden="true"><use href="#i-check"/></svg><span class="hk-tool__name">파일 읽기</span><span class="hk-tool__detail">회의록_1127.docx</span></summary>
    <div class="hk-tool__body"><pre>read_file("회의록_1127.docx") → 2,140자</pre></div></details>
  <details class="hk-tool" data-status="running" open>
    <summary><span class="hk-spinner hk-tool__icon" aria-hidden="true"></span><span class="hk-tool__name">표 만드는 중</span></summary><div class="hk-tool__body">항목을 담당자별로 묶고 있습니다.</div></details>
  <details class="hk-tool" data-status="pending">
    <summary><svg class="hk-icon hk-tool__icon" aria-hidden="true"><use href="#i-alert"/></svg><span class="hk-tool__name">승인 필요</span></summary>
    <div class="hk-tool__body hk-cluster"><button class="hk-btn hk-btn--primary hk-btn--sm" type="button">허용</button><button class="hk-btn hk-btn--sm" type="button">거절</button></div></details>
  <details class="hk-tool" data-status="error">
    <summary><svg class="hk-icon hk-tool__icon" aria-hidden="true"><use href="#i-alert"/></svg><span class="hk-tool__name">메일 보내기 실패</span><span class="hk-tool__detail">권한 없음</span></summary>
    <div class="hk-tool__body">메일 계정을 연결한 뒤 다시 시도해 주세요.</div></details>
  <article class="hk-msg hk-msg--assistant" aria-label="어시스턴트 답변">
    <div class="hk-msg__body hk-prose">
      <p>하드웨어 매출은 26% 줄었습니다<a class="hk-cite" href="#src-1" aria-label="출처 1">1</a>.</p>
      <div class="hk-code">
        <div class="hk-code__header"><span>python</span><button class="hk-btn hk-btn--icon hk-btn--sm" type="button" data-hk-copy aria-label="코드 복사" data-hk-tooltip><svg class="hk-icon hk-icon--sm" aria-hidden="true"><use href="#i-copy"/></svg></button></div>
        <pre><code>import csv</code></pre>
      </div>
      <ol class="hk-sources" aria-label="출처"><li id="src-1"><a href="#"><span class="hk-sources__num">1</span>3분기 IR 자료.pdf, 12쪽</a></li></ol>
    </div>
  </article>
  <article class="hk-msg hk-msg--assistant" aria-label="어시스턴트 답변" aria-busy="true">
    <div class="hk-msg__body"><span class="hk-typing" aria-hidden="true"><span></span><span></span><span></span></span></div></article>
<!-- Before the first token: three dots (.hk-typing). Replace them with the text when it starts; while streaming, a pulsing dot follows the last block. -->
  <article class="hk-msg hk-msg--assistant hk-msg--error" aria-label="오류">
    <div class="hk-msg__body">응답을 받지 못했습니다. 연결을 확인한 뒤 다시 시도해 주세요.</div>
    <div class="hk-msg__actions"><button class="hk-btn hk-btn--ghost hk-btn--sm" type="button"><svg class="hk-icon hk-icon--sm" aria-hidden="true"><use href="#i-refresh"/></svg>다시 시도</button></div></article>
  <div class="hk-chips" role="group" aria-label="추천 질문"><button class="hk-chip" type="button">이탈률 차이 원인 찾아줘</button></div>
</div>
<button class="hk-btn hk-btn--sm hk-chat__jump" type="button" data-hk-action="chat-jump" hidden>최신 메시지로</button>
<div class="hk-chat__footer">
  <form class="hk-composer" id="composer" aria-label="메시지 보내기">
    <label class="hk-visually-hidden" for="composer-input">메시지</label>
    <textarea class="hk-composer__input" id="composer-input" name="message" rows="1" placeholder="메시지를 입력하세요" data-hk-composer-input></textarea>
    <div class="hk-composer__actions">
      <span class="hk-composer__hint">Enter 전송 · Shift+Enter 줄바꿈</span>
      <button class="hk-btn hk-btn--icon hk-btn--sm hk-btn--primary" type="submit" aria-label="보내기"><svg class="hk-icon" aria-hidden="true"><use href="#i-arrow-up"/></svg></button>
    </div>
  </form>
</div>
```

```js
form.addEventListener("submit", (e) => { e.preventDefault(); send(input.value); form.reset(); HK.expandSheet(); HK.scrollChatToEnd(); });
HK.announce("답변을 작성하고 있습니다"); // once at start, once at the end
```

Agent work: grouped tool steps, an approval request, queued messages, reply actions and the send mode. Source: `examples/workbench.html`.

```html
<details class="hk-steps">
  <summary><span class="hk-dot" data-status="success" aria-hidden="true"></span><span class="hk-steps__count">도구 3개</span><span class="hk-steps__names">Read, Grep, Bash</span></summary>
  <div class="hk-steps__body">
    <details class="hk-tool" data-status="success"><summary><svg class="hk-icon hk-tool__icon" aria-hidden="true"><use href="#i-check"/></svg><span class="hk-tool__name">Read</span><span class="hk-tool__detail">src/payment/PaymentService.ts</span></summary></details>
    <details class="hk-tool" data-status="success"><summary><svg class="hk-icon hk-tool__icon" aria-hidden="true"><use href="#i-check"/></svg><span class="hk-tool__name">Bash</span><span class="hk-tool__detail">npm test -- payment</span></summary><div class="hk-tool__body"><pre>Tests: 12 passed</pre></div></details>
  </div>
</details>

<article class="hk-msg hk-msg--assistant" aria-label="어시스턴트 답변">
  <div class="hk-msg__body hk-prose"><p>테스트 12개 중 9개가 통과합니다.</p></div>
  <div class="hk-msg__actions hk-reveal"><button class="hk-btn hk-btn--icon hk-btn--sm" type="button" data-hk-copy aria-label="답변 복사" data-hk-tooltip><svg class="hk-icon hk-icon--sm" aria-hidden="true"><use href="#i-copy"/></svg></button></div>
</article>

<div class="hk-approval" role="group" aria-labelledby="ap-title">
  <p class="hk-approval__title" id="ap-title">권한 요청 <span class="hk-approval__kind">명령 실행</span></p>
  <p>테스트를 다시 돌려 남은 3개 실패를 확인합니다.</p>
  <pre>npm test -- payment --runInBand</pre>
  <div class="hk-approval__actions">
    <button class="hk-btn hk-btn--primary hk-btn--sm" type="button">허용</button>
    <button class="hk-btn hk-btn--sm" type="button">거절</button>
    <button class="hk-btn hk-btn--ghost hk-btn--sm" type="button">이유와 함께 거절</button>
  </div>
</div>

<div class="hk-queue" aria-label="보낼 메시지">
  <p class="hk-queue__head">끝나면 보낼 메시지 1개</p>
  <article class="hk-msg hk-msg--user hk-msg--queued" aria-label="대기 중인 메시지">
    <div class="hk-msg__body">영수증 생성도 같은 방식으로 분리해줘</div>
    <div class="hk-msg__actions hk-reveal"><span class="hk-msg__index" aria-label="1번째">1</span><button class="hk-btn hk-btn--ghost hk-btn--sm" type="button">수정</button><button class="hk-btn hk-btn--ghost hk-btn--sm" type="button">삭제</button><button class="hk-btn hk-btn--ghost hk-btn--sm" type="button">지금 보내기</button></div>
  </article>
</div>

<form class="hk-composer" aria-label="메시지 보내기">
  <button class="hk-composer__status" type="button" popovertarget="send-mode" aria-haspopup="menu" aria-expanded="false"><span class="hk-dot" data-status="running" aria-hidden="true"></span>작업 중 · <b>끝나면 보내기</b><svg class="hk-icon hk-icon--sm" aria-hidden="true"><use href="#i-chevron-down"/></svg></button>
  <div class="hk-menu" id="send-mode" popover role="menu" aria-label="작업 중에 보낼 때">
    <button class="hk-menu__item" type="button" role="menuitemradio" data-group="send" aria-checked="true">끝나면 보내기<span class="hk-menu__desc">지금 작업이 끝난 뒤 이어서 보냅니다</span></button>
    <button class="hk-menu__item" type="button" role="menuitemradio" data-group="send" aria-checked="false">지금 끼어들기<span class="hk-menu__desc">작업 중인 흐름에 바로 더합니다</span></button>
  </div>
  <label class="hk-visually-hidden" for="wb-composer">메시지</label>
  <textarea class="hk-composer__input" id="wb-composer" rows="1" placeholder="메시지" data-hk-composer-input></textarea>
  <div class="hk-composer__actions"><button class="hk-btn hk-btn--icon hk-btn--sm hk-btn--primary" type="submit" aria-label="보내기"><svg class="hk-icon" aria-hidden="true"><use href="#i-arrow-up"/></svg></button></div>
</form>
```

## Variants and states

- `.hk-msg--user`: right-aligned blue bubble (`--hk-color-accent-bg`) with white text, a 20px radius (8px on the bottom corner at the inline end), at most 85% of the pane width. `--assistant`: no bubble, reads like a document. `--error` is added to an assistant message and gives the body a danger-subtle fill, danger text and a 20px radius.
- `aria-busy="true"` on a `.hk-msg` shows a pulsing accent dot after the last child of the body. Remove the attribute when the answer ends. Update text in batches, not per character.
- `.hk-tool[data-status]`: a 12px-radius gray box with no border. `pending` (warning-subtle fill, warning icon, approval buttons), `running` (spinner, add `open`), `success` (success-colored icon), `error` (danger-subtle fill, danger icon and name).
- `.hk-msg__meta` (small status line), `.hk-msg__actions` (small icon buttons), `.hk-msg__status` (spinner plus text).
- `.hk-prose` styles headings, lists, quotes, inline code and tables. Table rows are separated by hairlines and the header text is muted, with no fill. `.hk-code` is a gray block (12px radius, no border); `.hk-code__header` holds the language and a copy button.
- `.hk-cite` is a 22px accent-subtle circle with a bold number. It turns solid blue with white text on hover. In `.hk-sources`, the number is bold accent text and a row gets a gray fill on hover.
- `.hk-chip` is a gray pill (36px tall, label type at weight 500, no border). `.hk-chip[aria-pressed="true"]` shows a selected filter with an accent-subtle fill and weight 600.
- `.hk-steps` groups consecutive tool calls into one row. The `<summary>` shows a status dot, `.hk-steps__count` (「도구 3개」, semibold), `.hk-steps__names` (the tool names in one monospace line with an ellipsis) and a chevron that turns when the group is open. Add `.hk-steps__fail` (danger text) for a failure count such as 「1개 실패」. `.hk-steps__body` stacks the `.hk-tool` steps on a white fill. Use it when a turn has more than one tool call. A single call stays a `.hk-tool`.
- `.hk-approval` is a standalone permission or plan request: a warning-subtle box with `__title` (with a muted `__kind`), a description, a `<pre>` (at most 200px tall, scrolls, wraps long lines) and `__actions`. The actions are 「허용」 (primary), 「거절」 and 「이유와 함께 거절」 (ghost). `.hk-approval--inline` is the one-line version for a card: the summary in monospace with an ellipsis, then 「허용」 and 「거절」 ([object-card.md](object-card.md)). A tool step that only needs a yes or no can stay a `.hk-tool[data-status="pending"]`.
- `.hk-queue` holds messages that wait for the agent to finish. It has a dashed rule above it and a `__head` caption (「끝나면 보낼 메시지 1개」). A waiting message is `.hk-msg.hk-msg--user.hk-msg--queued`: the body is dimmed and has a dashed accent outline. `data-state="failed"` on it makes the outline danger-colored. Pair `failed` with text such as 「보내지 못했습니다」 in `.hk-msg__meta`. `.hk-msg__index` is a numbered circle for the send order. Edit, delete and send-now buttons go in `.hk-msg__actions.hk-reveal`.
- `.hk-composer__status` is a pill button on the line above the input. It shows the agent state and the send mode (「작업 중 · 끝나면 보내기」). It opens a `.hk-menu` with one `menuitemradio` per mode ([overlays.md](overlays.md)). `hk.js` keeps `aria-expanded` and `aria-checked` current. Your code reads the chosen item and updates the `<b>` text and the send behavior.
- `.hk-reveal` on `.hk-msg__actions` shows the actions on hover or focus within the message, and always on touch screens. The row keeps its height, so the log does not jump.
- `data-hk-copy` on a button copies text. Inside `.hk-code` it copies the `<pre>`. Inside `.hk-msg` (for example in `.hk-msg__actions`) it copies `.hk-msg__body`. `data-hk-copy="text"` copies that literal text. `data-hk-copy-target="#id"` copies another element's text. After a click, `data-state="ok"` (success color) or `"fail"` (danger color) stays for 1.4 seconds. The copy button in `.hk-code__header` is slightly dimmed until the block is hovered or focused.
- `.hk-composer` is a gray field with a 24px radius and no resting border. On focus it gets a 2px blue border and a white fill.

## Accessibility

- The log is `role="log"` with `tabindex="0"` so keyboard users can scroll it. Give each message an `aria-label`. `hk.js` keeps the log scrolled to the end while the reader is within 80px of the bottom. Set `data-hk-follow="120"` (pixels) on the log to change the distance. If the reader scrolled up, new content shows the `chat-jump` button. A click scrolls down (smooth unless reduced motion) and hides it.
- `HK.announce(text)` writes to a hidden polite live region. Call it when streaming starts and ends, not per token.
- `data-hk-composer-input`: on a mouse or keyboard device, Enter submits through `form.requestSubmit()`. Shift+Enter inserts a newline. Enter during Korean IME composition (`isComposing` or `keyCode 229`) is ignored, so a syllable never sends early. It also resizes the textarea where `field-sizing` is unsupported and on form reset.
- On touch screens (`pointer: coarse`), Enter in `data-hk-composer-input` inserts a newline and the send button sends, because the on-screen keyboard has no Shift key. Ctrl+Enter or ⌘+Enter still sends. `hk.js` sets `enterkeyhint` to `enter` there and to `send` elsewhere, unless you set it. Override with `data-hk-enter="send"` (Enter sends on touch too) or `data-hk-enter="newline"` (Enter always inserts a newline). `.hk-composer__hint` is hidden below 900px. Change its text if you set `data-hk-enter`.
- `HK.expandSheet()` opens the conversation sheet below 900px and scrolls to the end. Elsewhere it does nothing. `HK.collapseSheet()` closes it. Escape collapses it when focus is inside the chat.
- Touch: composer icon buttons (36px) and chips (36px) grow to 44px. `.hk-tool` summaries are 44px at all times.
- A tool step shows status by icon and name, not only color. The summary toggles with Enter and Space.
- Citations are links with `aria-label="출처 1"`, and the `.hk-sources` list uses the same ids. Add `role="group"` to named chip rows.
- Copy buttons need `aria-label` (「코드 복사」, 「답변 복사」). The result is announced with `HK.announce` (「복사했습니다」 or 「복사하지 못했습니다」), so the color change is not the only signal. Without the clipboard API (plain HTTP) `hk.js` falls back to a hidden textarea. `HK.copy(text)` does the same from code and returns a promise of `true` or `false`.
- Approval buttons are normal buttons. Give a `.hk-approval` `role="group"` and `aria-labelledby` its title. Call `HK.announce` once when a request appears.
- A queued message is not announced by `hk.js`. Name it with `aria-label="대기 중인 메시지"` and give `.hk-msg__index` an `aria-label` such as 「1번째」.
- `.hk-steps` is a native `<details>`: Enter and Space toggle it. Its dot is `aria-hidden`, and the count text carries the meaning.
- Regenerate and stop are yours to wire. `hk.js` only provides the behaviors above. `examples/demo-chat.js` shows one wiring and is demo-only.

## Incorrect / Correct

Own Enter handler that ignores IME composition:

```js
ta.addEventListener("keydown", (e) => { if (e.key === "Enter") send(); });
```

```html
<textarea class="hk-composer__input" name="message" rows="1" data-hk-composer-input></textarea>
```

Citation as plain text, status by color only:

```html
<p>매출은 26% 줄었습니다[1]</p>
<details class="hk-tool" style="background: #fdecee"><summary>실패</summary></details>
```

```html
<p>매출은 26% 줄었습니다<a class="hk-cite" href="#src-1" aria-label="출처 1">1</a></p>
<details class="hk-tool" data-status="error"><summary><svg class="hk-icon hk-tool__icon" aria-hidden="true"><use href="#i-alert"/></svg><span class="hk-tool__name">메일 보내기 실패</span></summary></details>
```

Copy button with no feedback, written by hand:

```html
<button class="hk-btn hk-btn--icon hk-btn--sm" type="button" onclick="navigator.clipboard.writeText(code)">…</button>
```

```html
<button class="hk-btn hk-btn--icon hk-btn--sm" type="button" data-hk-copy aria-label="코드 복사"><svg class="hk-icon hk-icon--sm" aria-hidden="true"><use href="#i-copy"/></svg></button>
```

Queued message styled by hand, with failure shown by color only:

```html
<article class="hk-msg hk-msg--user" style="opacity: .5; outline: 1px dashed red">…</article>
```

```html
<article class="hk-msg hk-msg--user hk-msg--queued" data-state="failed" aria-label="대기 중인 메시지">
  <div class="hk-msg__body">영수증 생성도 같은 방식으로 분리해줘</div>
  <p class="hk-msg__meta">보내지 못했습니다</p>
</article>
```

Message actions that exist only on hover:

```css
.hk-msg .actions { visibility: hidden; } .hk-msg:hover .actions { visibility: visible; }
```

```html
<div class="hk-msg__actions hk-reveal">…</div>
```
