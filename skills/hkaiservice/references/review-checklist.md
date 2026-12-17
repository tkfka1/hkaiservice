# Review checklist

Run before reporting UI work as done. Every item should be a yes.

## Shell

- [ ] The page uses `.hk-shell[data-hk-shell]` with sidebar → main → chat in DOM order, copied from `examples/starter.html`.
- [ ] Nav toggle, nav close, chat toggle and sheet toggle buttons are all present with `aria-label`s.
- [ ] Page content is inside `.hk-content`; nothing but navigation in the sidebar; nothing but assistant UI in the chat.
- [ ] No top navbar, footer, floating chat button or second chat panel.
- [ ] At 1440px: three panes. At 1024px: hamburger drawer + main | chat. At 390px: hamburger, main, chat at the bottom. No horizontal page scroll.

## Tokens and components

- [ ] No raw colors, gradients, font families, numeric z-index or font weights in new CSS (`npx stylelint` passes).
- [ ] Every element uses an existing `.hk-*` component where one exists; markup matches its doc.
- [ ] Exactly one `.hk-btn--primary` per view (dialogs count as their own view).
- [ ] Each section is one `.hk-panel` on the canvas; no form field, list or table directly on the canvas; no panel or card nested in another; data in `.hk-list` or `.hk-table`.
- [ ] Works in dark mode without extra CSS.

## Accessibility

- [ ] One `<h1>` per page; headings in order.
- [ ] Every input has a visible `<label>`; help and errors are linked with `aria-describedby`; invalid fields have `aria-invalid="true"`.
- [ ] Icon-only buttons have `aria-label`; decorative SVGs have `aria-hidden="true"`.
- [ ] Status is never color alone: shape + color + short label (`.hk-dot`, `.hk-badge[data-status]`).
- [ ] Keyboard: everything reachable with Tab, visible focus ring, Esc closes drawer/dialog/menu, focus returns to the trigger.
- [ ] Targets are at least 24px on desktop and 44px on touch screens (the components handle this; custom controls must too).
- [ ] Streaming replies use `aria-busy` and one announcement at start and end.

## Copy

- [ ] Korean UI copy in one register (합니다체 by default).
- [ ] Buttons name the action (「초대 보내기」, not 「확인」). Dialog buttons repeat the action.
- [ ] Errors say what to fix or do next. Empty states are an icon and the action that fills them, no sentence, never a dead end.
- [ ] No sentence repeats what the title, label, tab or control already says. No 「없습니다」 lines, no backend details, no helper text unless the user would err without it (`docs/patterns/copy.md`).
- [ ] A change that can be restored applies at once with a 「실행 취소」 toast; only irreversible actions get a confirm dialog.
- [ ] No emoji, exclamation marks, ALL-CAPS or marketing words.
