# Changelog

## 0.6.0 (2026-12-18)

Quiet UI: the screen shows what the user can do and does not explain itself. Based on stop-describing-ui, the Vercel Web Interface Guidelines, GitHub Primer writing, IBM Carbon status indicators and Impeccable's "decide the direction first".

- New `docs/patterns/copy.md`: nine deletion rules, before/after examples, plain-writing rules, empty/error/no-result states, undo. `DESIGN.md` gets a "Direction: quiet" section, a shorter Voice section and new Do's; the skill, review checklist, anti-patterns, AGENTS snippets, Cursor rule and `llms.txt` point to it.
- Example pages and templates lose explanatory copy: helper sentences, menu descriptions, page-header descriptions and empty-state sentences. Empty states are an icon and the action that fills them; a no-result state is 「결과 없음」 and 「필터 해제」.
- Status shows shape, color and a label: `.hk-dot` and `.hk-badge[data-status]` draw a hollow ring (idle), bullseye (running), circle (success), triangle (attention) and diamond (error). Badge marks grow from 6px to 8px.
- `HK.toast(text, { action: { label, onClick } })` adds one undo button (`.hk-toast__action`, 44px on touch). The workbench demo archives at once and offers 「실행 취소」.
- Tabs: `data-hk-url="tab"` keeps the selected tab in the address (`?tab=id`) so a link or reload returns to it.
- Hit targets: breadcrumb links are at least 24px tall, segmented options and toast actions 44px on touch, and a tap anywhere in the composer box focuses the field.
- New `npm run check:copy` (part of `npm test`): dead-end empty states, description sentences, `...`, arrows in labels and backend or "nothing here" phrases on the example pages.
- New e2e suite `quiet` (26 checks): every target is 24px (44px touch) on all five pages, five statuses have five shapes, undo, URL tabs, empty states have an action, reduced motion.

## 0.5.3 (2026-12-09)

- Fix (regression in 0.5.2): in an iOS home-screen app with `apple-mobile-web-app-status-bar-style` `default` (every template here) the shell was `100lvh` tall, 68px taller than the screen it gets, so the composer sat below the bottom edge. Measured on an iPhone: `100dvh` = `innerHeight` = 844px, `100lvh` = 912px (the whole screen, status bar included). `--hk-viewport-full` is now `100dvh` plus the top safe-area inset there: unchanged with `default` (inset 0), and the whole screen with `black-translucent`, where `100dvh` leaves out the status bar and the inset is its height.

## 0.5.2 (2026-12-09)

iPhone home-screen apps fill the screen, and the keyboard is noticed there.

- Fix: iOS 26 reports `100dvh`, `100svh` and `100%` short by the status bar's height in a home-screen app (`display-mode: standalone`), so the shell ended above the home indicator with an empty band under the composer. The shell now fills `--hk-viewport-full`: `100dvh`, or `100lvh` in an iOS home-screen app, where it is the whole screen (there is no toolbar to collapse). Apps that size their own full-height containers can use `var(--hk-viewport-height, var(--hk-viewport-full))`.
- Fix: `hk.js` measures the keyboard against that full height instead of `innerHeight`, which shrinks with the keyboard in a home-screen app; the composer stayed under the keyboard there.
- Tests: the shell is `--hk-viewport-full` tall, and the keyboard is noticed when `innerHeight` shrinks with it (Chromium).

## 0.5.1 (2026-12-09)

- Fix: on phones the page could be taller than the screen (settings: 1128px on a 568px iPhone SE), so iOS Safari scrolled the whole page and the shell no longer matched the screen height. Hidden radios in `.hk-segmented` and visually hidden legends were positioned against the page; fieldsets now anchor them. With the shell, `html`/`body` no longer scroll at all.
- When the iOS keyboard opens, the shell follows Safari's pan of the visible area (`visualViewport` scroll), so the header and composer both stay on screen.
- Tests: every page must be exactly one screen tall on iPhone SE, 15, 15 Pro Max and landscape (WebKit) and in Chromium.

## 0.5.0 (2026-12-09)

Calmer colors and iPhone fixes.

- **Palette of 30 base colors** (14 neutrals, red/green/amber, 5 accent families) inspired by Pantone colors of the year, muted and contrast-tuned. Tints, hover and pressed colors are mixed from them at build time (`{ "mix": [a, b, t] }` in token files). Table in `docs/tokens.md`.
- **Accent themes**: `classic` (default, Classic Blue), `sage`, `magenta` (Viva Magenta), `peri` (Very Peri), `mocha` (Mocha Mousse), `graphite`. Old names keep working: blue→classic, teal/green→sage, orange→mocha, pink→magenta.
- **iPhone / Safari**: fields stay at 16px+ on touch so focus never zooms the page (also in compact density); no grey tap flash; no double-tap delay or long-press callout on controls; no page rubber-banding; safe-area padding in landscape; 44px targets for inline approvals and the brand link; `theme-color` (light and dark), web-app and format-detection meta tags in every page and template.
- New e2e suite `ios` (WebKit, iPhone 15 Pro profile), run in CI.

## 0.4.4 (2026-12-09)

- `docs/components/layout.md` documents the layout and text utilities and the last undocumented classes (`.hk-btn--block`, `.hk-card__footer`, `.hk-section__header`).
- `npm test` now fails if a CSS class has no documentation (`scripts/check-docs.mjs`).

## 0.4.3 (2026-12-08)

Internal cleanup; the CSS output renders identically (computed styles compared on 24 views) and the public API is unchanged.

- `hk.js` source split into ES modules in `src/js/` (one per feature), bundled into the same single `dist/hk.js` by esbuild (dev dependency only).
- Component CSS split into `src/css/components/` by group; cascade order listed in `scripts/lib/bundle.mjs`.
- `scripts/build.mjs` split into `scripts/lib/` (context, token outputs, bundling, DESIGN.md, pages and templates); output is byte-identical.
- e2e suites consolidated under `scripts/e2e/` with one runner (`node scripts/e2e/run.mjs [suite]`); 162 checks.
- Fix: toolbar fields now show the focus border. Removed the unused `.hk-composer__hint`.

## 0.4.2 (2026-12-08)

- `template-workbench/`: starter for dense tools (compact density, list | detail shell, status board, palette). `npx degit tkfka1/hkaiservice/template-workbench my-tool`.

## 0.4.1 (2026-12-08)

- Clicking the backdrop closes the command palette, like other dialogs.

## 0.4.0 (2026-12-08)

Patterns for dense tools, learned from a production agent dashboard built on hkaiservice.

- **Compact density**: `<html data-density="compact">` (body 14px, 36px controls, 196px sidebar; touch keeps 40px+). `HK.density`.
- **Text size**: `HK.textSize.set("sm"|"md"|"lg")`; font tokens scale with `--hk-text-scale`.
- **Detail shell variant**: `data-hk-right="detail"` turns the right column into a resizable detail pane (`.hk-detail`), full screen with a back button on phones. `HK.openDetail/closeDetail`, `hk:detail-close` event.
- **Object cards and boards**: `.hk-card--object` with a status bar and stretched title button, `.hk-board`, `.hk-dot`, `.hk-badge[data-status]`, `.hk-chip__count`, `.hk-tag`, `.hk-reveal`.
- **Command palette** `.hk-palette[data-hk-palette]` (⌘K/Ctrl K, filtering listbox) and **shortcuts** `HK.shortcuts.add()` with an automatic `?` dialog.
- **Agent chat**: `.hk-steps` (grouped tool calls), `.hk-approval` (+ inline), `.hk-queue` / `.hk-msg--queued`, `.hk-composer__status` (send mode).
- **Menus**: labels, separators, `menuitemradio`/`menuitemcheckbox`, descriptions, flip and follow scroll, bottom sheet on phones.
- `data-hk-copy` copy buttons, `.hk-toolbar` (filters on the canvas), `.hk-setting` rows, `.hk-meter`.
- `hk.js` works in React/Vue SPAs: re-entrant `init()`, new markup initialised automatically, settings synced across tabs.
- Touch keyboards: Enter adds a line in the composer (`data-hk-enter` to change). Chat log stays pinned when the log resizes.
- New tokens: `--hk-shadow-raised`, `--hk-shell-list-width`, `--hk-shell-detail-min`, `--hk-z-raised`. Example: `examples/workbench.html`.

## 0.3.2 (2026-12-05)

- Dark: visible fill for citations, accent badges and selected chips (accent subtle 1.20 → 1.32:1), skeletons on a lighter fill.
- Disabled fields show a dashed edge and dimmed text instead of fading the whole field.
- Drawer list fades at the bottom so it is clear that it scrolls.

## 0.3.1 (2026-12-05)

Mobile usability and dark mode.

- Mobile chat peek is a one-row composer (165px → 110px).
- Expanded mobile chat sheet is modal (main `inert`, scrim over the header; tapping the scrim collapses it without falling through).
- Editing a page field on a phone hides the docked chat so the keyboard leaves room for the form.
- Dialogs open as a bottom sheet under 600px.
- 44px tap areas for citations, breadcrumb links and theme swatches; drawer footer divider; recent conversations no longer indented.
- Dark mode: more separation between canvas and panels (1.11 → 1.20:1), faint edges on panels, cards, menus and dialogs, field borders and switch tracks that meet 3:1, lighter selected tab, visible graphite swatch, visible sheet handle.
- New tokens: `--hk-color-bg-track`, `--hk-color-border-field`, `--hk-color-border-elevated`. Contrast gate: 226 checks.

## 0.3.0 (2026-12-05)

- Accent themes: `data-accent="blue|teal|green|orange|pink|graphite"` on `<html>`, independent of light/dark. Defined in `tokens/accents.tokens.json`; every theme × mode passes the WCAG AA gate (222 checks).
- `HK.accent.get()/set()` with persistence; pickers `.hk-swatches` / `.hk-swatch` (`data-hk-accent`) and `.hk-segmented` (`data-hk-mode`).
- New tokens: `--hk-color-fg-on-danger`, `--hk-swatch-*`. Danger buttons no longer use `on-accent`.
- Fix: selected nav icon in dark mode now meets 3:1 contrast.
- Settings example has a 화면 panel (mode + theme); components page has a theme switcher.
- `docs/theming.md`.

- `template/`: standalone starter folder (CDN assets, AGENTS.md, CLAUDE.md). Use with `npx degit tkfka1/hkaiservice/template my-service` or GitHub "Use this template".

## 0.2.0 (2026-11-28)

Visual refresh in a Toss-like style. Breaking for anyone overriding sizes.

- Gray canvas with white panels; almost no borders. New `.hk-panel` component; forms, lists and tables go inside panels.
- Larger type: body 17px, UI 15px, title 26px bold, heading 20px bold. Weight 700 allowed for titles.
- Larger radii (8/12/20/24px), larger controls (44px buttons, 52px inputs), new `.hk-btn--lg`.
- Default button is gray filled; inputs are filled; tabs are segmented; user chat bubble is blue; chat pane floats as a card.
- Shell widths: sidebar 256px, chat 384px (wide) / 336px (medium).
- New tokens: `--hk-color-bg-field`, `--hk-color-bg-control`, `--hk-color-accent-bg-active`, `--hk-font-weight-bold`, `--hk-shell-gap`.

## 0.1.0 (2026-11-28)

First public version.

- App shell: sidebar | main | chat with wide (≥1200px), medium (900–1199px, drawer) and compact (<900px, drawer + bottom chat) modes.
- Tokens in W3C DTCG 2025.10 JSON with light and dark themes, built to `--hk-*` CSS variables; WCAG 2.2 AA contrast gate.
- Components: button, form fields, select, checkbox, radio, switch, nav, card, list, table, badge, avatar, kbd, banner, toast, empty state, skeleton, spinner, dialog, menu, tooltip, tabs, chat message, prose, code block, tool call, citations, chips, composer.
- `hk.js`: drawer focus management, chat sheet, keyboard-aware viewport, chat auto-follow, IME-safe composer, tabs, menus, tooltips, toast, theme.
- Agent docs: DESIGN.md (Google format), AGENTS.md snippet, Claude Code skill, Cursor rule, llms.txt.
