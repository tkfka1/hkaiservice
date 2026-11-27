# Three-pane AI app shell: layout and interaction research

Research date: 2026-11-28. Scope: hkaiservice's default shell: navigation | workspace | AI chat on desktop, and navigation drawer + workspace + bottom-docked chat on mobile.

## Executive recommendation

Treat the workspace as the primary surface and the chat as a Material-style **supporting pane**, not as the page itself. Keep all three panes persistent only when the workspace can remain at least `560px` wide. Below that threshold, collapse navigation first, then turn chat into an overlay or bottom sheet. This follows the useful common ground across Claude Artifacts, ChatGPT Canvas, VS Code/Cursor, Figma, and v0: conversation stays close to the artifact, but never removes direct manipulation of the artifact.

Recommended defaults:

| Token | Default | Allowed range / behavior |
|---|---:|---|
| Left navigation | `240px` | Resize `200–320px`; collapse to `64px` rail or `0px` |
| Main workspace | fluid | `min-width: 560px` wide desktop; `480px` in temporary two-pane mode |
| AI chat | `360px` | Resize `320–520px`, capped at `40vw` |
| Pane divider | `1px` visual | `8px` pointer hit area; visible focus ring |
| Header | `48–56px` | Keep controls at least `44×44px` on touch |
| Mobile composer dock | `56–88px` | Grows with text to `144px`, then textarea scrolls |

Do not force a nominal “desktop” three-pane composition into a `1024px` window. At that width, `240 + 560 + 360 = 1160px` before dividers, so one supporting pane must collapse.

## What shipping products establish

| Product | Observed pattern | Lesson for hkaiservice |
|---|---|---|
| Claude Artifacts [P1] | An artifact opens beside the conversation and remains directly editable; mobile exposes artifacts as a dedicated destination. | Keep the artifact/workspace editable while chat is present; use a dedicated mobile chat/artifact state rather than squeezing desktop panes. |
| ChatGPT Canvas [P2] | Long-form work opens in a separate, side-by-side editing surface with selection-scoped requests, inline feedback, direct editing, and version restore. | Selection-aware prompts and inline results reduce trips to the chat panel. Preserve undo/version affordances in the workspace. |
| Cursor [P3] | Agent work has its own sidebar; browser/editor output can stay embedded and selectable. | A persistent agent pane is useful for long-running work, but workspace selection should supply context without manual copy/paste. |
| VS Code Copilot [P4][P5] | Chat defaults to the secondary sidebar so Explorer/source control can remain in the primary sidebar; views can be moved and the layout customized. | Three panes work when each has a distinct job. Let users hide, move where practical, resize, and restore panes. |
| Notion [P6] | The hierarchical sidebar is collapsible by button and shortcut; AI chats are a navigable, persistent collection. | Persist pane state and expose a keyboard toggle. Chat history belongs in navigation, not in a temporary menu only. |
| Linear [P7] | The sidebar fully collapses through a border control, command menu, or `[` shortcut to create a focused view. | Provide redundant pointer, keyboard, and command-palette paths; full collapse matters more than a permanently cramped rail. |
| GitHub Copilot web [P8] | Copilot can open from page context and also offers a full-page immersive chat. | Provide an “open chat full page” fallback for narrow layouts and deep research sessions. |
| v0 [P9] | Live preview, element selection, a design panel, and natural-language instruction coexist; design mode is unavailable on mobile. | Keep direct controls near the selected object. It is acceptable to simplify advanced pane tooling on mobile. |
| Figma [P10] | Agent prompts can be on-canvas or in a persistent sidebar; a running task can be reopened from its canvas indicator; desktop can pop the agent into a separate window. | Offer a lightweight contextual entry point plus the persistent chat. Long-running work needs status where its effect occurs. |

The product pattern is not “chat always on the right.” It is **persistent supporting conversation at wide widths, contextual prompts close to selected work, and a focused/full-page fallback when space or task depth demands it**.

## Adaptive layout model

Use window width as a starting signal, then enforce pane minimums from actual available shell width. Material 3 defines compact `<600dp`, medium `600–839dp`, expanded `840–1199dp`, large `1200–1599dp`, and extra-large `≥1600dp` classes [G1]. Fluent uses nearby web ranges and explicitly recommends reflow, show/hide, and re-architecting rather than uniform shrinking [G2].

### `<600px`: phone

- Show only the workspace in normal flow.
- Put a hamburger at top-left; it opens a **modal navigation drawer** `min(320px, 88vw)` wide.
- Dock a collapsed chat composer to the bottom. Tapping its history/expand affordance opens chat as a bottom sheet.
- Do not keep an icon rail. A `56–64px` rail consumes too much of a `360–430px` screen.
- Offer a full-screen chat state for long answers, history search, attachments, and settings.

### `600–839px`: portrait tablet / small split window

- Default to workspace only plus a nonpersistent navigation drawer.
- Chat opens as either a `360–420px` trailing overlay or a bottom sheet, according to orientation and task.
- In landscape, permit workspace + chat only if the workspace retains `≥480px`; otherwise overlay chat.
- Remember open state, but do not automatically reopen an overlay after rotation if it would cover most of the workspace.

### `840–1199px`: landscape tablet / small desktop

- Use a `64px` navigation rail or fully collapsed navigation.
- Allow workspace + `320–360px` chat side by side when the workspace remains `≥520px`.
- Opening full navigation should temporarily overlay, not compress, the two working panes.
- At `840–999px`, default chat closed unless chat is the active task. At `1000–1199px`, remember the user's last chat state.

### `1200–1599px`: desktop

- Show all three panes by default: `240px | minmax(560px, 1fr) | 360px`.
- If a user widens either sidebar until the center would fall below `560px`, clamp the drag; offer collapse rather than silently damaging the workspace.
- For document-centric routes, center readable prose inside the workspace at `65–80ch`; the workspace pane itself can remain wider.

### `≥1600px`: wide desktop

- Keep navigation near `240–280px`; do not scale it proportionally.
- Let chat restore a saved width up to `520px`; `400–440px` is a comfortable default for code, citations, and tool cards.
- Put surplus width into the workspace or an artifact inspector only when the route defines one. Avoid empty proportional gutters in chat.

### Content-based override

Breakpoints cannot know whether the center is a text editor, canvas, table, or terminal. Each workspace route should publish a minimum useful inline size, normally `480–720px`. Collapse priority is:

1. expanded navigation → rail/hidden;
2. persistent chat → overlay/sheet;
3. workspace-specific secondary inspector → tab/popover;
4. never reduce the primary workspace below its declared minimum.

This is the web equivalent of Material's supporting-pane strategy [G3] and Apple's advice to hide sidebars when space is limited [G4].

## Pane controls and resizing

- Put explicit hide/show buttons in pane headers. Do not rely on drag gestures or a divider-only control.
- Make each divider a keyboard-operable `role="separator"` with `aria-orientation="vertical"`, `aria-valuemin`, `aria-valuemax`, and `aria-valuenow`.
- Arrow keys resize by `10px`; `Shift+Arrow` by `50px`; `Home`/`End` go to min/max. Double-click resets the default.
- Use a `1px` visible divider centered in an `8px` hit target. Increase the hit target to `12px` for coarse pointers without changing visual weight.
- During pointer drag, update a CSS custom property on `requestAnimationFrame`; suppress text selection; do not animate width.
- Persist widths per user and layout class. Store desktop and tablet values separately so a narrow window does not overwrite a wide-screen preference.
- On automatic collapse, retain the last expanded width. Announce only the resulting state, not every resize increment.
- A user-opened pane should remain open across same-class navigation. An automatically overlaid pane should close after navigation only when it obscures the destination.
- Provide “Reset layout” and pane commands in a command palette. VS Code and Linear show why recovery and keyboard paths matter [P4][P7].

## Mobile chat: dock, sheet, and snap points

Use two connected surfaces:

1. **Collapsed dock:** a `56–88px` composer, attachment button, send/stop button, and “open conversation” control. It is nonmodal and leaves the workspace interactive.
2. **Conversation sheet:** contains history plus the same composer. Preserve draft, attachments, scroll position, and model selection when moving between dock and sheet.

Recommended resting positions:

- `peek`: composer only, `max(72px, composer intrinsic height) + env(safe-area-inset-bottom)`;
- `medium`: `45dvh`, clamped to `320–520px`;
- `large`: `calc(100dvh - 48px - env(safe-area-inset-top))`;
- landscape phone: skip `medium`; use peek or large.

Apple defines medium (about half-height), large, and custom sheet detents, recommends a grabber, and expects swipe-to-dismiss [G5]. Material distinguishes persistent standard sheets from blocking modal sheets [G6]. Apply that semantic distinction:

- Peek and a reference-preserving medium sheet may be **nonmodal**; do not set `aria-modal` or trap focus.
- A large sheet with a scrim that blocks the workspace is **modal**; use dialog behavior, `inert` the background, and trap focus.
- Do not call a surface modal visually while leaving background controls operable, or mark it `aria-modal` while allowing interaction.
- Provide buttons for every drag action: Expand, Collapse, and Close. The grabber alone is inaccessible and undiscoverable.
- Keep composer state stable when crossing detents. If the keyboard opens from medium, expand enough to keep at least `160px` of message history above the composer.

## Virtual keyboard, viewport, and safe areas

`100dvh` handles dynamic browser chrome, but the on-screen keyboard is not generally included in viewport units [W1]. Use progressive layers:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
```

```css
.app-shell { block-size: 100vh; block-size: 100dvh; }
.composer { padding-block-end: max(12px, env(safe-area-inset-bottom)); }
```

- Use `100svh` when a surface needs the stable smallest viewport with browser chrome expanded, such as an empty state. Do not set it as the chat shell's `min-height`; that can prevent the shell shrinking above the keyboard.
- Prefer `interactive-widget=resizes-content` where supported; it makes the layout viewport and viewport units react to the keyboard [W2]. Test iOS Safari and installed PWAs because support differs.
- Fallback to `window.visualViewport.height` and `offsetTop`, written to CSS variables on `resize`/`scroll`; throttle with `requestAnimationFrame` [W3]. Clear the override when the input blurs.
- Do not infer keyboard height from a fixed pixel threshold alone; split screen, pinch zoom, and browser chrome also change the visual viewport.
- If using the VirtualKeyboard API, `env(keyboard-inset-height)` is progressive enhancement, not the sole path [W4].
- Use `viewport-fit=cover` only with `env(safe-area-inset-*)` padding. Apply left/right insets in landscape too.
- Make the message list the scroll container; keep composer outside it. Set `min-block-size: 0`, `overscroll-behavior: contain`, and `scroll-padding-block-end` to the composer height.
- On focus, scroll the textarea into view only if obscured. Do not jump the whole transcript to the latest message when the user is reading older content.
- Never disable pinch zoom with `user-scalable=no` or a restrictive `maximum-scale` [W2].

## Focus, keyboard, and ARIA

- Desktop inline navigation and chat are landmarks (`<nav aria-label="Primary">`, `<aside aria-label="AI assistant">`), not dialogs.
- The hamburger button uses `aria-controls` and `aria-expanded`. A modal drawer should use native `<dialog>.showModal()` where feasible; otherwise implement `role="dialog"`, `aria-modal="true"`, a label, background `inert`, and a real focus trap.
- On modal open, move focus inside, normally to the drawer heading or first meaningful control. `Tab`/`Shift+Tab` stay inside; `Escape` closes; closing returns focus to the invoker [A1].
- A nonmodal overlay must not use `aria-modal`, make the workspace inert, or trap focus. Give it a close button and a predictable shortcut.
- Keep DOM reading order navigation → main → chat even if CSS repositions panes. Do not use positive `tabindex` to repair visual order.
- Every icon button needs an accessible name and `44×44px` touch target. Show shortcuts in tooltips, but do not make hover the only disclosure.
- Do not move focus when a response arrives. Offer “Jump to latest response” and “Focus response” controls.
- At 400% zoom, allow panes to reflow into one surface rather than preserving sticky headers and three narrow columns; Fluent makes the same exception for drawer headers/footers [G7].

## Chat log and streaming responses

- Mark the transcript container `role="log"` with an accessible label. `log` has implicit `aria-live="polite"` and `aria-atomic="false"`, fitting ordered chat additions [A2].
- Each turn should expose author, content, status, and actions in a stable structure. Keep timestamps optional and out of the primary reading flow unless requested.
- Avoid announcing every streamed token. Set `aria-busy="true"` on the active message/log during streaming, update visually, then set it false at completion; test NVDA/Firefox, JAWS/Chrome, and VoiceOver/Safari.
- Also use a small separate polite status region for bounded messages: “Generating response”, “Response stopped”, “Response complete”, and errors. Do not expose animated “thinking” text as a continuously changing live region.
- Append a user turn immediately. Show a stable pending indicator if no first token arrives within about `300ms`; after `10s`, show elapsed status and keep Stop available.
- Render incoming text at most once per animation frame, preferably in `30–60ms` batches. Use a streaming-aware Markdown parser so incomplete fences, links, and tables do not flicker or reflow wildly [S1].
- While the reader is within `48px` of the bottom, follow the stream. The moment they scroll upward, stop auto-follow and show a “Jump to latest” button with an unread/update count.
- Keep selection stable while streaming. Do not replace the whole message DOM node on every chunk.
- Change Send to Stop during generation; keep retry/edit controls hidden or disabled until the turn settles. A stopped partial answer remains readable and is labeled “Stopped”.
- Separate tool progress from final prose. Collapse verbose steps by default after completion, but keep failures and approvals visible.
- On network failure, preserve the partial response, show an inline error, and offer Retry from the last user turn. Never silently discard a draft or partial result.

## Modern CSS and web-platform guidance

- Build the shell with CSS Grid areas and `minmax(0, 1fr)`. Pane widths live in custom properties, for example `var(--nav-w)` and `var(--chat-w)`; logical properties support RTL.
- Use viewport media queries to choose the shell mode. Use `container-type: inline-size` and `@container` inside workspace/chat components so cards, tool calls, and message actions respond to their actual pane width [W5].
- Use `:has()` for local presentation such as highlighting a pane containing focus or an open popover. Keep application state in attributes/classes; do not make critical behavior depend only on a complex relational selector.
- Use native `<dialog>` for blocking drawers/sheets. Use the Popover API for nonmodal menus, model pickers, and attachment controls; popovers are explicitly nonmodal [W6]. Persistent chat is neither a menu nor a popover.
- `scrollbar-gutter: stable` prevents transcript width shifts. `content-visibility: auto` can help very long histories, but verify find-in-page, focus, and measured scroll restoration.
- View Transitions may soften route or full-page-chat changes, but should not wrap token streaming, drag resizing, or keyboard opening. Feature-detect and keep the state change correct without animation [W7].
- Animate pane entry with opacity/transform for `120–180ms`; avoid animating grid width during interactive resize. Never delay focus until an animation ends.
- Under `prefers-reduced-motion: reduce`, remove sheet/sidebar travel, smooth scrolling, streaming cursor pulses, and View Transitions. Use an immediate state change or a short opacity fade [W8].

## Trade-offs and decisions

- **Persistent chat vs workspace width:** persistence improves iteration and status awareness; below the center minimum it damages the primary task. Collapse chat rather than both panes.
- **Overlay vs reflow on tablet:** overlay preserves workspace geometry and selection but covers content. Reflow supports simultaneous reference but causes disruptive line and canvas changes. Default to overlay below `1000px`; let task-specific routes opt into two-pane.
- **Resizable panes vs simplicity:** resizing serves code, citations, and accessibility zoom, but adds state and keyboard work. Ship constrained resizing on desktop, fixed sizes on touch-first layouts.
- **Bottom sheet vs full-page mobile chat:** a medium sheet preserves context; full page is better for long transcripts, attachments, and keyboard use. Support both as detents/states rather than choosing one.
- **Native dialog vs custom sheet:** native dialog supplies top-layer and modal behavior; custom dragging supplies detents. Build dragging around dialog semantics, not instead of them.
- **Streaming speed vs stability:** per-token paint feels fast but causes reflow and screen-reader noise. Batch visual updates and announce bounded states.

## Acceptance checks

- At `360`, `600`, `840`, `1024`, `1200`, `1440`, and `1920px`, the workspace never falls below its route minimum.
- Resize from wide → narrow → wide without losing pane widths, draft, selection, chat scroll, or focus.
- Test phone portrait/landscape with keyboard open, browser bars expanded/retracted, safe-area cutouts, pinch zoom, and installed PWA mode.
- Test keyboard-only open/close/resize, Escape, focus return, and nonmodal access to the workspace.
- Test NVDA/Firefox, JAWS/Chrome, VoiceOver/Safari, 200% and 400% zoom, forced colors, and reduced motion.
- Stream a long Markdown answer while selecting text and while scrolled up; no scroll hijack, token spam, focus jump, or large layout oscillation.

## Sources

### Product references

- [P1] Claude Help, “What are artifacts and how do I use them?” https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them
- [P2] OpenAI, “Introducing canvas” https://openai.com/index/introducing-canvas/
- [P3] Cursor, “New Coding Model and Agent Interface” https://cursor.com/changelog/2-0
- [P4] VS Code 1.95, “Chat in the Secondary Side Bar” https://code.visualstudio.com/updates/v1_95
- [P5] VS Code, “Custom Layout” https://code.visualstudio.com/docs/editor/custom-layout
- [P6] Notion, “Navigate with the sidebar” https://www.notion.com/help/navigate-with-the-sidebar
- [P7] Linear, “Collapsible Sidebar” https://linear.app/changelog/unpublished-collapsible-sidebar
- [P8] GitHub Docs, “Asking GitHub Copilot questions in GitHub” https://docs.github.com/en/copilot/using-github-copilot/copilot-chat/asking-github-copilot-questions-in-github
- [P9] v0 Docs, “Design mode” https://v0.dev/docs/design-mode
- [P10] Figma Learn, “Work with the Figma agent in design files” https://help.figma.com/hc/en-us/articles/37998629035799-Work-with-the-Figma-agent-in-design-files

### Platform, accessibility, and web references

- [G1] Material 3, “Breakpoints” https://m3.material.io/foundations/layout/breakpoints/overview
- [G2] Fluent 2, “Layout” https://fluent2.microsoft.design/layout
- [G3] Android Developers, “Canonical layouts” https://developer.android.com/develop/adaptive-apps/guides/canonical-layouts
- [G4] Apple HIG, “Sidebars” https://developer.apple.com/design/human-interface-guidelines/sidebars
- [G5] Apple HIG, “Sheets” https://developer.apple.com/design/human-interface-guidelines/sheets
- [G6] Material 3, “Bottom sheets” https://m3.material.io/components/bottom-sheets/guidelines
- [G7] Fluent 2, “Drawer” https://fluent2.microsoft.design/components/web/react/core/drawer/usage
- [A1] WAI-ARIA APG, “Dialog (Modal) Pattern” https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- [A2] W3C WCAG Technique ARIA23, `role=log` https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA23
- [W1] web.dev, “The large, small, and dynamic viewport units” https://web.dev/blog/viewport-units
- [W2] MDN, viewport meta and `interactive-widget` https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport
- [W3] MDN, `VisualViewport` https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport
- [W4] MDN, CSS `env()` including safe-area and keyboard insets https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env
- [W5] MDN, CSS container queries https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries
- [W6] MDN, Popover API https://developer.mozilla.org/en-US/docs/Web/API/Popover_API
- [W7] MDN, View Transition API https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API
- [W8] MDN, `prefers-reduced-motion` https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion
- [S1] Vercel, “Introducing Streamdown: Open source Markdown for AI streaming” https://vercel.com/changelog/introducing-streamdown
