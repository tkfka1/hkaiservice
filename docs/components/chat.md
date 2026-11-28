# Chat

Chat components make up the conversation in the assistant pane: messages, formatted answers, tool steps, citations, suggestions and the composer.

## Use when / Don't use when

Use inside `.hk-chat` (the right pane, or the bottom sheet below 900px) for everything the assistant says and the user types. The pane is a floating white card (24px radius, 384px wide, 336px between 900px and 1199px, inset 12px from the top, right and bottom edges). Content inside it needs no panel.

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
        <div class="hk-code__header"><span>python</span><button class="hk-btn hk-btn--icon hk-btn--sm" type="button" aria-label="코드 복사" data-hk-tooltip><svg class="hk-icon hk-icon--sm" aria-hidden="true"><use href="#i-copy"/></svg></button></div>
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

## Variants and states

- `.hk-msg--user`: right-aligned blue bubble (`--hk-color-accent-bg`) with white text, a 20px radius (8px on the bottom corner at the inline end), at most 85% of the pane width. `--assistant`: no bubble, reads like a document. `--error` is added to an assistant message and gives the body a danger-subtle fill, danger text and a 20px radius.
- `aria-busy="true"` on a `.hk-msg` shows a pulsing accent dot after the last child of the body. Remove the attribute when the answer ends. Update text in batches, not per character.
- `.hk-tool[data-status]`: a 12px-radius gray box with no border. `pending` (warning-subtle fill, warning icon, approval buttons), `running` (spinner, add `open`), `success` (success-colored icon), `error` (danger-subtle fill, danger icon and name).
- `.hk-msg__meta` (small status line), `.hk-msg__actions` (small icon buttons), `.hk-msg__status` (spinner plus text).
- `.hk-prose` styles headings, lists, quotes, inline code and tables. Table rows are separated by hairlines and the header text is muted, with no fill. `.hk-code` is a gray block (12px radius, no border); `.hk-code__header` holds the language and a copy button.
- `.hk-cite` is a 22px accent-subtle circle with a bold number. It turns solid blue with white text on hover. In `.hk-sources`, the number is bold accent text and a row gets a gray fill on hover.
- `.hk-chip` is a gray pill (36px tall, label type at weight 500, no border). `.hk-chip[aria-pressed="true"]` shows a selected filter with an accent-subtle fill and weight 600.
- `.hk-composer` is a gray field with a 24px radius and no resting border. On focus it gets a 2px blue border and a white fill.

## Accessibility

- The log is `role="log"` with `tabindex="0"` so keyboard users can scroll it. Give each message an `aria-label`. `hk.js` keeps the log scrolled to the end while the reader is within 48px of the bottom. If the reader scrolled up, new content shows the `chat-jump` button. A click scrolls down (smooth unless reduced motion) and hides it.
- `HK.announce(text)` writes to a hidden polite live region. Call it when streaming starts and ends, not per token.
- `data-hk-composer-input`: Enter submits through `form.requestSubmit()`. Shift+Enter inserts a newline. Enter during Korean IME composition (`isComposing` or `keyCode 229`) is ignored, so a syllable never sends early. It also resizes the textarea where `field-sizing` is unsupported and on form reset.
- `HK.expandSheet()` opens the conversation sheet below 900px and scrolls to the end. Elsewhere it does nothing. `HK.collapseSheet()` closes it. Escape collapses it when focus is inside the chat.
- Touch: composer icon buttons (36px) and chips (36px) grow to 44px. `.hk-tool` summaries are 44px at all times.
- A tool step shows status by icon and name, not only color. The summary toggles with Enter and Space.
- Citations are links with `aria-label="출처 1"`, and the `.hk-sources` list uses the same ids. Add `role="group"` to named chip rows.
- Copy buttons, regenerate and stop are yours to wire. `hk.js` only provides the behaviors above. `examples/demo-chat.js` shows one wiring and is demo-only.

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
