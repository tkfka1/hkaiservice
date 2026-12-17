# Copy

Rules for every string in the UI. A screen shows what the user can do. It does not explain itself. Sources: stop-describing-ui, GitHub Primer (plain, short writing) and the Vercel Web Interface Guidelines (content and copy).

## Keep a sentence only when the user would make a real mistake without it

Every sentence is something the user must read before acting. Go through each string in this order and delete it at the first match.

1. **It says what the feature is.** The page title, tab or button already says it. Turn it into an action label or delete it.
2. **The verb is generic** (「확인」, 「관리」, 「설정」, 「새로 만들기」). Use the verb that names what happens, with its object: 「저장소 연결」, 「문서 올리기」.
3. **It lists several consequences.** Keep the most critical one. Deleting data, charging money and notifying other people always stay.
4. **It mentions storage, logging, syncing or background work.** Delete it.
5. **It explains how to undo with the same control.** A switch that turns something off also turns it on. Delete it.
6. **The page already says it** (title, nav, section). Delete it.
7. **It says something is missing or unavailable** (「없습니다」, 「할 수 없습니다」). Delete it. The exception is a limit the user would otherwise try and fail at, such as a role that cannot do an action: one short line with an icon.
8. **It tells the user where to go to enable something.** Put the button or switch there instead (「Pro로 업그레이드」).
9. **It is a paragraph, or uses symbols as separators** (`→`, `>`, `|`, `:`, `!`, bullets). Split it into short lines led by an icon, and use spacing.

If nothing is left, leave nothing. An empty helper slot is better than a filler sentence.

## Before and after

| Before | After |
| --- | --- |
| 아직 프로젝트가 없습니다. 프로젝트를 만들고 문서를 올리면 AI가 분석합니다. + 새로 만들기 | icon + 「프로젝트 만들기」 |
| 끄면 AI 자동 답변과 웹 예약이 멈춥니다. 고객 메시지는 대화 기록에만 저장됩니다. 헤더의 「답변 꺼짐」에서 다시 켤 수 있습니다. | 「AI 자동 답변을 일시 중지합니다」 |
| 촘촘하게 하면 한 화면에 더 많이 보입니다 | (nothing; the segmented control says it) |
| 바꾸면 바로 적용되고 이 브라우저에 저장됩니다. | (nothing) |
| 이메일 주소 형식이 아닙니다. | 「name@company.com 형식으로 입력해 주세요」 |
| Pro 요금제에서 사용할 수 있습니다. | 「Pro로 업그레이드」 button |

## Write plainly

- Short sentences, one idea each. Plain words, no ornament, no marketing, no adjectives that praise (「강력한」, 「간편한」).
- 합니다체, active voice: 「저장했습니다」, not 「저장이 완료되었습니다」. Requests: 「-해 주세요」.
- Say what happened and what to do next. Never blame the user, never show a raw error code alone.
- Numerals for counts (「문서 8개」), a space before units, thousands separators. Use `…` (one character), never `...`.
- Placeholders show an example (「예: 3분기 실적 분석」), not an instruction.

## Empty, error and no-result states

- A screen is never a dead end. Every empty state has the action that fills it. Every no-result state has the way out (「필터 해제」). Every error has the next step (retry, edit, contact).
- Empty list: icon + one action button. Add no sentence. The page title and the button carry the meaning.
- No results after a search or filter: a two-word title (「결과 없음」) + the action that clears it.
- Errors sit next to the control that failed. State what to fix, not what went wrong inside.

## Changes the user can undo

Apply the change at once and show a toast with 「실행 취소」 (`HK.toast(text, { action })`). Use a confirm dialog only for what cannot be restored (permanent delete, sending, charging).

## Status

Color is never the only signal. Show the shape (`.hk-dot`, `.hk-badge[data-status]`) with a short label: 실행 중, 확인 필요, 오류, 대기, 완료. See [feedback.md](../components/feedback.md).

## Checks

`npm run check:copy` fails on dead-end empty states, `...`, arrows and separators in labels, and explanatory phrases in the example pages. It cannot judge meaning, so still read each string against the list above.
