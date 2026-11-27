---
# GENERATED from tokens/*.tokens.json by scripts/build.mjs. Edit the token files, then run npm run build.
version: alpha
name: hkaiservice
description: Calm, dense, Korean-first UI for AI-assisted services. App shell is sidebar | main | chat.
colors:
  primary: "#2061B6"
  on-primary: "#FFFFFF"
  neutral: "#F9FAFC"
  error: "#BA2B28"
  light:
    canvas: "#F9FAFC"
    surface: "#FFFFFF"
    sunken: "#F2F4F8"
    muted: "#EAEDF2"
    on-surface: "#181C23"
    on-surface-muted: "#5D646E"
    on-surface-subtle: "#6A707A"
    border: "#DEE1E7"
    border-strong: "#6A707A"
    focus: "#2061B6"
    primary: "#2061B6"
    primary-hover: "#1B509B"
    on-primary: "#FFFFFF"
    primary-subtle: "#DDEBFE"
    on-primary-subtle: "#1B509B"
    error: "#BA2B28"
    error-subtle: "#FDF2F2"
    success: "#217541"
    success-subtle: "#E8F9EB"
    warning: "#8B5511"
    warning-subtle: "#FEF6E7"
  dark:
    canvas: "#0A0D13"
    surface: "#11141A"
    sunken: "#0A0D13"
    muted: "#22272F"
    on-surface: "#EAEDF2"
    on-surface-muted: "#A0A5AE"
    on-surface-subtle: "#8D939C"
    border: "#2E333D"
    border-strong: "#6A707A"
    focus: "#72AFF5"
    primary: "#72AFF5"
    primary-hover: "#9EC8FB"
    on-primary: "#0A0D13"
    primary-subtle: "#132B4D"
    on-primary-subtle: "#9EC8FB"
    error: "#F28885"
    error-subtle: "#4D1C1A"
    success: "#6ECC8A"
    success-subtle: "#16321F"
    warning: "#F0BA59"
    warning-subtle: "#422B0D"
typography:
  display:
    fontFamily: Pretendard Variable
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  title:
    fontFamily: Pretendard Variable
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  heading:
    fontFamily: Pretendard Variable
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0px
  body-md:
    fontFamily: Pretendard Variable
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0px
  body-sm:
    fontFamily: Pretendard Variable
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  label-md:
    fontFamily: Pretendard Variable
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0px
  label-sm:
    fontFamily: Pretendard Variable
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0px
  code:
    fontFamily: ui-monospace
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 20px
  "6": 24px
  "8": 32px
  "10": 40px
  "12": 48px
  "16": 64px
  sidebar-width: 240px
  chat-width: 360px
  header-height: 56px
  content-max: 960px
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  surface-enter:
    duration: 260ms
    delay: 0ms
    timingFunction: "cubic-bezier(0, 0, 0.2, 1)"
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.4, 0, 1, 1)"
components:
  button-primary:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.on-primary}"
    rounded: "{rounded.md}"
    height: 40px
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.light.primary-hover}"
    textColor: "{colors.light.on-primary}"
  button-secondary:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.md}"
    height: 40px
  input:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.md}"
    height: 40px
  card:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.lg}"
    padding: 16px
  nav-item-selected:
    backgroundColor: "{colors.light.primary-subtle}"
    textColor: "{colors.light.on-primary-subtle}"
    rounded: "{rounded.md}"
  message-user:
    backgroundColor: "{colors.light.primary-subtle}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.lg}"
  message-assistant:
    backgroundColor: "{colors.light.muted}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.lg}"
  app-canvas:
    backgroundColor: "{colors.light.canvas}"
    textColor: "{colors.light.on-surface}"
  sidebar:
    backgroundColor: "{colors.light.sunken}"
    textColor: "{colors.light.on-surface}"
  help-text:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface-muted}"
  placeholder:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface-subtle}"
  link:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.primary}"
  badge-danger:
    backgroundColor: "{colors.light.error-subtle}"
    textColor: "{colors.light.error}"
  badge-success:
    backgroundColor: "{colors.light.success-subtle}"
    textColor: "{colors.light.success}"
  badge-warning:
    backgroundColor: "{colors.light.warning-subtle}"
    textColor: "{colors.light.warning}"
  button-primary-dark:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
  surface-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.on-surface}"
  sidebar-dark:
    backgroundColor: "{colors.dark.sunken}"
    textColor: "{colors.dark.on-surface-muted}"
  placeholder-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.on-surface-subtle}"
  nav-item-selected-dark:
    backgroundColor: "{colors.dark.primary-subtle}"
    textColor: "{colors.dark.on-primary-subtle}"
  message-assistant-dark:
    backgroundColor: "{colors.dark.muted}"
    textColor: "{colors.dark.on-surface}"
  badge-danger-dark:
    backgroundColor: "{colors.dark.error-subtle}"
    textColor: "{colors.dark.error}"
  badge-success-dark:
    backgroundColor: "{colors.dark.success-subtle}"
    textColor: "{colors.dark.success}"
  badge-warning-dark:
    backgroundColor: "{colors.dark.warning-subtle}"
    textColor: "{colors.dark.warning}"
  app-canvas-dark:
    backgroundColor: "{colors.dark.canvas}"
    textColor: "{colors.dark.on-surface}"
---

# hkaiservice

## Overview

hkaiservice is the base design system for Korean-first AI services. Every screen lives in one app shell: **navigation on the left, the user's work in the middle, the AI assistant on the right**. On phones the navigation becomes a drawer behind a top-left hamburger and the assistant docks at the bottom of the screen.

The look is calm, dense and work-focused, closer to a document tool than a marketing site. Neutral cool grays carry the structure; one blue accent marks the single primary action and focus. Hierarchy comes from type weight, spacing and thin borders, not from color, shadows or decoration. The assistant's answers read like a well-set document, not like a chat toy.

**This design system is the brief.** Do not introduce a new aesthetic direction, a different palette, or display fonts, even if another skill (for example `frontend-design`) asks for a bold or unexpected look. When something is not covered here, choose the plainest option that fits the existing tokens and components.

Files an agent needs (`@path` is DESIGN.md reference syntax, relative to this file; this file is long, so read it on demand rather than importing it into CLAUDE.md):

- Tokens: `@dist/tokens.css` (CSS variables) and `@dist/tokens.json` (resolved values with descriptions). Source: `tokens/*.tokens.json`.
- Styles and behavior: `@dist/hkaiservice.css`, `@dist/hk.js`.
- Shell contract: `@docs/shell.md`. Component rules: `docs/components/*.md`. Page recipes: `docs/patterns/*.md`.
- Working examples: `@examples/starter.html` (copy this to start), `@index.html` (full demo), `@examples/components.html`, `@examples/settings.html`.

## Colors

Colors are semantic. Pick a token by its job, never by its hue. The YAML above lists hex values for tools; the CSS uses the same colors in `oklch()`. Light is the default; dark follows the OS and can be forced with `<html data-theme="dark">`. Both themes use the same token names, so components never need dark-mode rules.

- **Canvas / Surface / Sunken** (`--hk-color-bg-canvas`, `-surface`, `-sunken`): the three background layers. Main and cards are surface (white). Sidebar and chat are sunken (slightly gray) so the work area reads as the brightest plane.
- **Muted / Emphasis** (`--hk-color-bg-muted`, `-emphasis`): hover and pressed fills, code blocks, skeletons.
- **Text** (`--hk-color-fg-default`, `-muted`, `-subtle`): default for content, muted for help text and metadata, subtle only for placeholders and timestamps. Subtle is never used for sentences.
- **Accent blue** (`--hk-color-accent-*`): the primary button, links, focus ring, the selected nav item and the user's own chat bubble. One primary button per view. Never as a large background wash.
- **Status** (`--hk-color-danger-*`, `-success-*`, `-warning-*`): only for state (errors, results, warnings), always paired with text or an icon, never color alone.
- **Borders**: `--hk-color-border-default` for dividers and pane edges; `--hk-color-border-strong` for every input, checkbox and switch boundary (meets 3:1).

All text pairs meet WCAG 2.2 AA (4.5:1) in both themes; `npm run check:contrast` enforces it in CI.

Status badges map to meaning, not to taste: `--success` done or healthy, `--warning` needs attention or waiting (「확인 필요」, 「초대 대기」), `--danger` failed or blocked, `--accent` new or highlighted, default (no modifier) neutral or in progress.

The YAML keys follow the DESIGN.md naming convention. In code, always use the CSS variable on the right:

<!-- hk:color-map:start -->
| DESIGN.md key (`colors.light.*` / `colors.dark.*`) | CSS variable |
| --- | --- |
| `canvas` | `var(--hk-color-bg-canvas)` |
| `surface` | `var(--hk-color-bg-surface)` |
| `sunken` | `var(--hk-color-bg-sunken)` |
| `muted` | `var(--hk-color-bg-muted)` |
| `on-surface` | `var(--hk-color-fg-default)` |
| `on-surface-muted` | `var(--hk-color-fg-muted)` |
| `on-surface-subtle` | `var(--hk-color-fg-subtle)` |
| `border` | `var(--hk-color-border-default)` |
| `border-strong` | `var(--hk-color-border-strong)` |
| `focus` | `var(--hk-color-border-focus)` |
| `primary` | `var(--hk-color-accent-bg)` |
| `primary-hover` | `var(--hk-color-accent-bg-hover)` |
| `on-primary` | `var(--hk-color-fg-on-accent)` |
| `primary-subtle` | `var(--hk-color-accent-subtle)` |
| `on-primary-subtle` | `var(--hk-color-accent-subtle-fg)` |
| `error` | `var(--hk-color-danger-fg)` |
| `error-subtle` | `var(--hk-color-danger-subtle)` |
| `success` | `var(--hk-color-success-fg)` |
| `success-subtle` | `var(--hk-color-success-subtle)` |
| `warning` | `var(--hk-color-warning-fg)` |
| `warning-subtle` | `var(--hk-color-warning-subtle)` |
<!-- hk:color-map:end -->

## Typography

One family: **Pretendard** (Hangul and Latin), falling back to system Korean fonts. Code uses the system monospace stack. Use the composite text tokens as CSS `font` shorthands: `font: var(--hk-text-body)`.

- **body** 16px / 1.7 for chat and reading. Hangul fills the em box, so line height is higher than typical Latin UI.
- **ui** 14px / 1.5 for controls, nav, tables and help text. **label** is the same size at weight 500.
- **title** 22px / 600 for the single page title. **heading** 18px / 600 for sections and dialogs.
- **caption** 12px for badges and timestamps only, never for paragraphs.
- **display** 28px appears only on onboarding screens, never in dense app screens. Empty states use **heading**.

<!-- hk:type-map:start -->
| DESIGN.md key (`typography.*`) | CSS (use as `font:` shorthand) |
| --- | --- |
| `display` | `font: var(--hk-text-display)` |
| `title` | `font: var(--hk-text-title)` |
| `heading` | `font: var(--hk-text-heading)` |
| `body-md` | `font: var(--hk-text-body)` |
| `body-sm` | `font: var(--hk-text-ui)` |
| `label-md` | `font: var(--hk-text-label)` |
| `label-sm` | `font: var(--hk-text-caption)` |
| `code` | `font: var(--hk-text-code)` |
<!-- hk:type-map:end -->

Weights are 400, 500 and 600 only. Hangul at 700 looks heavy; do not use bold headings. Letter spacing is always 0. `word-break: keep-all` is set globally so Korean wraps between words.

## Layout

Spacing uses a 4px grid (`--hk-space-1` = 4px … `--hk-space-16` = 64px). Common rhythm: 8px inside controls, 16px inside cards and list rows, 24px between page sections. Page content sits in `.hk-content`, max 960px wide, centered in main; long text is limited to `--hk-shell-prose-max` (672px).

Density is moderate: controls are 40px tall (`--hk-size-control-md`), 44px on touch screens. Prefer lists and tables over grids of cards for data. Use `.hk-stack`, `.hk-cluster` and `.hk-grid` utilities for simple arrangement.

## App Shell

The shell is the contract that every page follows. Full spec with markup and ARIA: `@docs/shell.md`. Copyable skeleton: `@examples/starter.html`.

```
Wide ≥1200px                      Medium 900–1199px          Compact <900px
┌────────┬──────────────┬───────┐ ┌──────────────┬───────┐  ┌──────────────┐
│Sidebar │ Main         │ Chat  │ │☰ Main        │ Chat  │  │☰ Main        │
│ 240px  │ fluid        │ 360px │ │ fluid        │ 320px │  │              │
│ nav    │ header       │ log   │ │              │       │  │              │
│        │ .hk-content  │       │ │ (sidebar is  │       │  ├──────────────┤
│        │              │compose│ │  a drawer)   │compose│  │ Chat ▲       │
└────────┴──────────────┴───────┘ └──────────────┴───────┘  │ composer     │
                                                           └──────────────┘
```

- Exactly one `.hk-sidebar` (navigation only), one `<main class="hk-main">` (all page content), and one `<aside class="hk-chat">` (all assistant UI) inside `<div class="hk-shell" data-hk-shell>`.
- Main always starts with `.hk-main__header`: the nav toggle (hamburger) on the left, a short title, actions on the right.
- Below 1200px the sidebar is a modal drawer: hamburger opens it, Esc / scrim / a nav link closes it, focus moves in and returns. Below 900px chat docks at the bottom: composer always visible, the conversation expands upward on demand.
- Do not add a top navbar, footer, second sidebar, floating chat bubble or a second chat surface. Do not put page content in the sidebar or the chat pane.
- State is set by `hk.js` through attributes on `.hk-shell` (`data-sidebar`, `data-chat`, `data-drawer`, `data-sheet`). Do not toggle classes yourself.

## Elevation & Depth

Depth comes from the three background layers and 1px borders. There is a single shadow token, `--hk-shadow-overlay`, used only for things that float above the page: the drawer, the mobile chat sheet, dialogs, menus, tooltips and toasts. Cards, buttons and inputs have no shadow.

## Shapes

Corners are softly rounded and consistent by size: 4px for small marks (badges, checkboxes), 8px for controls (buttons, inputs, nav items), 12px for containers (cards, lists, messages, composer), 16px for dialogs and the mobile sheet, full for avatars, switches and chips. Do not mix sharp and rounded corners in one view.

## Motion

Motion only answers a user action. Hover and press transitions take 120ms; menus and toasts 180ms; the drawer and sheet 260ms with decelerating easing on enter and accelerating on exit. Nothing animates on page load, nothing loops except loading indicators, and no element moves for decoration. With `prefers-reduced-motion: reduce` all duration tokens become 0ms.

Streaming answers render in small batches (every 30–60ms), not per character, with a blinking caret while `aria-busy="true"`.

## Voice & Content Strategy

- **Tone:** polite, short, specific. Statements use 합니다체 (「저장했습니다」). Requests use 「-해 주세요」, confirmation questions use 「-할까요?」. 해요체 is acceptable for consumer products; pick one register per product and keep it. No exclamation marks, no marketing phrases, no emoji.
- **Labels:** buttons name the action as object + verb: 「문서 올리기」, 「변경 사항 저장」, 「삭제」. Never 「확인」/「Submit」 when a specific verb exists. Dialog buttons repeat the action: 「취소」 + 「삭제」.
- **Errors:** say what failed and what to do next: 「파일을 읽지 못했습니다. 암호를 해제한 뒤 다시 올려 주세요.」 Never blame the user, never show raw error codes alone.
- **Empty states:** what will appear here, plus one action.
- **Suggested prompts** (`.hk-chip` in chat) are written in the user's own voice, e.g. 「이탈률 차이 원인 찾아줘」.
- **AI answers:** lead with the answer, then the evidence. Cite sources with numbered `.hk-cite` marks. Say plainly what the assistant could not check.
- **Numbers and dates:** `2026-11-27 18:40` in tables, relative time (「3분 전」) in feeds, thousands separators, units after a space where Korean style allows (「71억 원」).
- **Capitalization (Latin):** sentence case everywhere. No ALL-CAPS labels.

## Components

Each component has a doc with when to use, markup, states, accessibility and incorrect/correct examples. Read the doc before using a component.

- **Button** → `@docs/components/button.md`: `.hk-btn`, `--primary`, `--danger`, `--ghost`, `--icon`, `--sm`, `--block`.
- **Form fields** → `@docs/components/form.md`: `.hk-field`, `.hk-label`, `.hk-input`, `.hk-textarea`, `.hk-select`, `.hk-check`, `.hk-switch`, `.hk-help`, `.hk-error-text`.
- **Navigation** → `@docs/components/nav.md`: `.hk-nav`, `.hk-nav__item`, `.hk-nav__label`.
- **Card and list** → `@docs/components/card-list.md`: `.hk-card`, `.hk-list`.
- **Table** → `@docs/components/table.md`: `.hk-table-wrap`, `.hk-table`.
- **Feedback** → `@docs/components/feedback.md`: `.hk-banner`, `.hk-badge`, `HK.toast()`, `.hk-empty`, `.hk-skeleton`, `.hk-spinner`.
- **Overlays** → `@docs/components/overlays.md`: `.hk-dialog`, `.hk-menu`, `data-hk-tooltip`.
- **Tabs** → `@docs/components/tabs.md`: `[data-hk-tabs]`, `.hk-tabs__*`.
- **Chat** → `@docs/components/chat.md`: `.hk-msg`, `.hk-prose`, `.hk-code`, `.hk-tool`, `.hk-cite`, `.hk-sources`, `.hk-chip`, `.hk-composer`.

Icons are inline SVG line icons on a 24px grid, `stroke: currentcolor`, 1.75 stroke, sized with `.hk-icon` (20px) or `.hk-icon--sm` (16px). The examples include a sprite (`@examples/icons.svg`) that the build inlines into each page; copy the `<svg style="display:none">` block from `examples/starter.html` into your page. Lucide matches the style if you need more.

<!-- hk:icon-list:start -->
Available icons (`<use href="#i-NAME"/>`): `menu`, `panel-left`, `panel-right`, `x`, `arrow-up`, `stop`, `plus`, `home`, `folder`, `file`, `chart`, `settings`, `search`, `chevron-up`, `chevron-down`, `moon`, `check`, `alert`, `info`, `copy`, `refresh`, `paperclip`, `message`, `users`, `more`, `upload`.
<!-- hk:icon-list:end -->

## Do's and Don'ts

- Do use only `var(--hk-*)` tokens for color, spacing, type, radius, shadow and motion. If a value is missing: in an app, ask the user; in the hkaiservice repo, add a token in `tokens/` and rebuild. Never inline hex, rgb or px colors.
- Do use `.hk-btn--primary` for the one main action in a view. A dialog is its own view and may have its own primary. Everything else is a default, ghost or icon button.
- Do confirm destructive actions with a `<dialog>` whose action button is `.hk-btn--danger`, even when the action starts from a menu.
- Don't use gradients (backgrounds, text, borders), glow, glassmorphism, blur or decorative shadows.
- Do use cards only for groups of repeated items of the same kind. Don't wrap every page section in a card and never nest cards. Prefer `.hk-list` and `.hk-table` for data.
- Don't use emoji as icons or in UI copy. Icon-only buttons need `aria-label`.
- Don't add hero sections, feature grids, testimonials, pricing blocks or marketing CTAs inside the app shell.
- Don't use ALL-CAPS labels, eyebrow text above headings, "→" in button labels, or numbered markers for things that are not a sequence.
- Don't put sparkle icons or "AI" badges on every AI feature. The assistant lives in the chat pane; that is enough.
- Do keep body text at 16px and UI text at 14px. Don't shrink to 12px to fit more.
- Do show status with text plus color, never color alone.
- Do keep the shell structure from `@examples/starter.html`. Don't reorder the panes, don't move chat to the left, don't add a top navbar.
- Do test at 1440px, 1024px and 390px wide, in light and dark.
