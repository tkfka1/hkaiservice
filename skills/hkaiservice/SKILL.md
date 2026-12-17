---
name: hkaiservice
description: Builds and reviews UI with the hkaiservice design system (tokens --hk-*, classes .hk-*, app shell sidebar | main | chat, mobile hamburger drawer and bottom chat). Use when creating or changing pages, screens, layouts, forms, dashboards, settings, tables, dialogs, chat or assistant UI, HTML or CSS in a project that uses hkaiservice, or when asked to check UI against the design system.
license: MIT
---

# hkaiservice

hkaiservice is the brief. Do not introduce another aesthetic direction, palette, display font or layout, even if a general design skill suggests a bold look. If something is not covered, choose the plainest option that uses existing tokens and components.

Paths below are relative to the hkaiservice package root (`node_modules/hkaiservice/` in apps, the repo root when working on hkaiservice itself).

## Build a new screen

1. Read `DESIGN.md` (rules, voice) and `docs/shell.md` (shell contract).
2. Pick the closest recipe in `docs/patterns/` and the closest example page: `examples/starter.html` (blank), `index.html` (workspace + chat), `examples/settings.html` (forms).
3. For a new project, start from `template/` (`npx degit tkfka1/hkaiservice/template my-service`), or `template-workbench/` for dense tools that manage many live objects (compact density, list | detail); it loads hkaiservice from the CDN and needs no path changes. Otherwise copy the shell from `examples/starter.html` unchanged, except the two `../dist/` asset paths and the `../` brand link, which you point at your installed copy or the CDN (see the comment in the file). Edit only: nav items, `.hk-main__title`, the content inside `.hk-content`, and the chat handler.
4. For each piece of UI, open its doc in `docs/components/` and copy the markup. Use only classes and `data-hk-*` hooks that exist there.
5. If you need a value that has no token, stop and ask, or add it to `tokens/*.tokens.json` when working in the hkaiservice repo. Never inline colors.
6. Write Korean copy per `docs/patterns/copy.md` and the Voice section of `DESIGN.md`. The screen shows, it does not explain: delete every sentence that its title, label or control already says.
7. Verify (below). Fix every finding before you report.

## Add a component (hkaiservice repo only)

1. Check `docs/components/` first; most needs are a variant of something that exists.
2. Add CSS to the matching file in `src/css/components/` (button, form, data, navigation, feedback, overlays, chat) inside `@layer hk.components`, tokens only.
3. Add an example to `examples/components.html`, a doc to `docs/components/<name>.md` using the template in AGENTS.md, and a line to the Components section of `DESIGN.md`.
4. `npm run build && npm test`, then `npm run test:e2e` with `npm run serve` running.

## Verify

- Screenshot or open the page at 1440×900, 1024×768 and 390×844, light and dark (`<html data-theme="dark">`).
- Keyboard: Tab through the page; the hamburger opens the drawer at 1024 and 390, Esc closes it and focus returns.
- Run `references/review-checklist.md`. Check output against `references/anti-patterns.md`.
- Search your diff: no `#hex`, `rgb(`, `gradient(`, emoji, `font-family:` other than `var(--hk-…)`, no `.hk-card` inside `.hk-card`.

## Hard rules

- Shell: `.hk-sidebar` (navigation only) | `<main class="hk-main">` (content in `.hk-content`) | `<aside class="hk-chat">` (assistant only). No top navbar, footer, floating chat button or second chat surface.
- Tokens only: `var(--hk-*)` for color, spacing, type, radius, shadow, motion. Typography via `font: var(--hk-text-body)` and friends.
- One `.hk-btn--primary` per view. Destructive actions use `.hk-btn--danger` and a confirm dialog.
- Page = page header on the gray canvas, then one white `.hk-panel` per section. Fields, lists and tables go inside panels. Never nest panels or cards. Data goes in `.hk-list` or `.hk-table`.
- Icons: inline SVG `.hk-icon` with `aria-hidden="true"`; icon-only buttons have `aria-label`. No emoji.
- Streaming replies: `aria-busy="true"` on the message, `HK.announce()` at start and end only, Send becomes Stop.
- Status: shape + color + short label (`.hk-dot`, `.hk-badge[data-status]`), never color alone. Undoable changes apply at once with a 「실행 취소」 toast. Empty states have the action, no sentence.
- Korean: 합니다체, labels that name the action (「변경 사항 저장」), errors say what failed and what to do next.
