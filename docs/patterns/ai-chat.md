# Pattern: AI chat turn

How a real app should drive `.hk-chat`. Working demo: `examples/demo-chat.js` (fake replies). The chat pane is a floating white card next to the page. The user's messages are blue bubbles with white text; the assistant's answers have no bubble.

## Flow

1. **User sends.** Append `article.hk-msg.hk-msg--user` (blue bubble) immediately, clear the composer, call `HK.expandSheet()` (no-op outside compact) and `HK.scrollChatToEnd()`.
2. **Waiting.** Append the assistant message with `aria-busy="true"` and `.hk-typing` (three dots) in its body; replace the dots with the first text chunk. Call `HK.announce("답변을 작성하고 있습니다")` once.
3. **Tools.** Show each tool call as `details.hk-tool` with `data-status="running"`, then `success` or `error` (a danger-subtle box). Steps that need approval use `data-status="pending"` (a warning-subtle box) and stay open with 「허용」/「거절」 buttons.
4. **Streaming.** Append text into the same message node in batches (every 30–60ms). Do not replace the message element per chunk. Send becomes Stop: `aria-label="응답 멈추기"` and the stop icon.
5. **Done.** Remove `aria-busy`, restore Send, `HK.announce("답변을 완료했습니다")`. Show actions (copy, regenerate) in `.hk-msg__actions`.
6. **Stopped / failed.** Keep the partial text. Mark it in `.hk-msg__meta` (「멈춤」) or use `.hk-msg--error` with a 「다시 시도」 button. Never discard the user's message or draft.

```html
<article class="hk-msg hk-msg--assistant" aria-label="어시스턴트 답변" aria-busy="true">
  <div class="hk-msg__body hk-prose"><span class="hk-typing" aria-hidden="true"><span></span><span></span><span></span></span></div>
</article>
```

## Content rules

- Lead with the answer, then evidence. Cite with `a.hk-cite` (`aria-label="출처 1"`) and list sources in `ol.hk-sources`.
- Say what the assistant could not check.
- Render markdown into `.hk-prose`. Code blocks use `.hk-code` with a language label and a copy button.
- Suggested follow-ups are `.hk-chip` buttons in `.hk-chips`, at most three, removed once the user sends.
- Composer: Enter sends, Shift+Enter adds a line. `hk.js` ignores Enter while a Korean IME is composing.

## Don't

- Don't auto-scroll while the reader is scrolled up; `hk.js` shows 「최신 메시지로」 instead.
- Don't announce every token or use `aria-live="assertive"`.
- Don't show a fake typing delay before real content arrives.
- Don't put chat UI in the main pane.
