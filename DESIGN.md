---
# GENERATED from tokens/*.tokens.json by scripts/build.mjs. Edit the token files, then run npm run build.
version: alpha
name: hkaiservice
description: Calm, dense, Korean-first UI for AI-assisted services. App shell is sidebar | main | chat.
colors:
  primary: "#1D4D87"
  on-primary: "#FFFFFF"
  neutral: "#F2F5F9"
  error: "#9C3D3A"
  light:
    canvas: "#F2F5F9"
    surface: "#FFFFFF"
    sunken: "#F2F5F9"
    muted: "#E8EBEF"
    field: "#F2F5F9"
    control: "#E8EBEF"
    on-surface: "#1F2123"
    on-surface-muted: "#505356"
    on-surface-subtle: "#67696C"
    border: "#E8EBEF"
    border-strong: "#67696C"
    focus: "#1D4D87"
    primary: "#1D4D87"
    primary-hover: "#1B4375"
    on-primary: "#FFFFFF"
    primary-subtle: "#E7ECF3"
    on-primary-subtle: "#1A416F"
    error: "#9C3D3A"
    error-subtle: "#F9ECEA"
    success: "#397247"
    success-subtle: "#EAF0EB"
    warning: "#90601F"
    warning-subtle: "#F4EEE8"
  dark:
    canvas: "#0A0C0F"
    surface: "#1F2123"
    sunken: "#292B2E"
    muted: "#292B2E"
    field: "#292B2E"
    control: "#292B2E"
    on-surface: "#E8EBEF"
    on-surface-muted: "#AEB1B5"
    on-surface-subtle: "#909296"
    border: "#3B3D40"
    border-strong: "#909296"
    focus: "#84AFDC"
    primary: "#4875AA"
    primary-hover: "#3C6AA0"
    on-primary: "#FFFFFF"
    primary-subtle: "#313A44"
    on-primary-subtle: "#84AFDC"
    error: "#E88E8B"
    error-subtle: "#3F3334"
    success: "#87C293"
    success-subtle: "#303A36"
    warning: "#E0B771"
    warning-subtle: "#3D3932"
typography:
  display:
    fontFamily: Pretendard Variable
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: 0px
  title:
    fontFamily: Pretendard Variable
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: 0px
  heading:
    fontFamily: Pretendard Variable
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: 0px
  body-md:
    fontFamily: Pretendard Variable
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0px
  body-sm:
    fontFamily: Pretendard Variable
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  label-md:
    fontFamily: Pretendard Variable
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0px
  label-sm:
    fontFamily: Pretendard Variable
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0px
  code:
    fontFamily: ui-monospace
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
rounded:
  sm: 8px
  md: 12px
  lg: 20px
  xl: 24px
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
  sidebar-width: 256px
  chat-width: 384px
  header-height: 64px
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
    height: 44px
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.light.primary-hover}"
    textColor: "{colors.light.on-primary}"
  button-secondary:
    backgroundColor: "{colors.light.control}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.md}"
    height: 44px
  input:
    backgroundColor: "{colors.light.field}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.md}"
    height: 44px
  panel:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  card:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.lg}"
    padding: 20px
  nav-item-selected:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.md}"
  message-user:
    backgroundColor: "{colors.light.primary}"
    textColor: "{colors.light.on-primary}"
    rounded: "{rounded.lg}"
  message-assistant:
    backgroundColor: "{colors.light.muted}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.lg}"
  app-canvas:
    backgroundColor: "{colors.light.canvas}"
    textColor: "{colors.light.on-surface}"
  sidebar:
    backgroundColor: "{colors.light.canvas}"
    textColor: "{colors.light.on-surface-muted}"
  help-text:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.on-surface-muted}"
  button-default:
    backgroundColor: "{colors.light.control}"
    textColor: "{colors.light.on-surface}"
  field-placeholder:
    backgroundColor: "{colors.light.field}"
    textColor: "{colors.light.on-surface-subtle}"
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
    backgroundColor: "{colors.dark.canvas}"
    textColor: "{colors.dark.on-surface-muted}"
  button-default-dark:
    backgroundColor: "{colors.dark.control}"
    textColor: "{colors.dark.on-surface}"
  field-placeholder-dark:
    backgroundColor: "{colors.dark.field}"
    textColor: "{colors.dark.on-surface-subtle}"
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

The look is bright, friendly and generous, in the style of Korean consumer apps such as Toss. Everything sits on a light gray **canvas**; each section of a page is a white **panel** with large rounded corners; the chat pane floats as a white card. There are almost no lines: grouping comes from the gray/white contrast and from spacing. Type is large and confident: bold titles, 17px body text. One calm accent (Classic Blue by default) marks the primary action, the user's own messages and focus. Buttons and inputs are filled shapes, not outlines. The assistant's answers read like a well-set document, not like a chat toy.

**This design system is the brief.** Do not introduce a new aesthetic direction, a different palette, or display fonts, even if another skill (for example `frontend-design`) asks for a bold or unexpected look. When something is not covered here, choose the plainest option that fits the existing tokens and components.

**Direction: quiet.** The screen shows what the user can do and gets out of the way. The direction is chosen here, so do not pick another, but do make these decisions before drawing a screen and apply them the same way on every screen:

- **One job per screen**, named by its title. One primary action. Everything else is secondary or in a menu.
- **Type steps, spacing and color roles come from the tokens** (display, title, heading, body, ui, label, caption; the space scale; the semantic color roles). Pick the step by the role of the text, not by taste, and do not invent sizes between steps.
- **No generic defaults:** no centered hero, no card grid where a list reads better, no icon on every row, no badge on everything, no decoration that carries no information.
- **Words last, and few.** Follow `@docs/patterns/copy.md`: the title, the controls and the shapes say what the screen does, so delete the sentences that repeat them.

Files an agent needs (`@path` is DESIGN.md reference syntax, relative to this file; this file is long, so read it on demand rather than importing it into CLAUDE.md):

- Themes: `@docs/theming.md` (accent themes and light/dark).
- Tokens: `@dist/tokens.css` (CSS variables) and `@dist/tokens.json` (resolved values with descriptions). Source: `tokens/*.tokens.json`.
- Styles and behavior: `@dist/hkaiservice.css`, `@dist/hk.js`.
- Shell contract: `@docs/shell.md`. Component rules: `docs/components/*.md`. Page recipes: `docs/patterns/*.md`.
- Working examples: `@examples/starter.html` (copy this to start), `@examples/workbench.html` (dense list | detail tool), `@index.html` (full demo), `@examples/components.html`, `@examples/settings.html`.

## Colors

Colors are semantic. Pick a token by its job, never by its hue. The YAML above lists hex values for tools; the CSS uses the same colors in `oklch()`. Light is the default; dark follows the OS and can be forced with `<html data-theme="dark">`. Both themes use the same token names, so components never need dark-mode rules.

- **Canvas** (`--hk-color-bg-canvas`, light gray): the app background behind the sidebar, the main pane and the page area.
- **Surface** (`--hk-color-bg-surface`, white): panels, cards, the chat pane, dialogs and menus. Content is grouped on surfaces; never put form fields directly on the canvas.
- **Field / Sunken** (`--hk-color-bg-field`, `-sunken`): the gray fill of inputs, the composer, code blocks and tool calls on a surface.
- **Control / Muted / Emphasis** (`--hk-color-bg-control`, `-muted`, `-emphasis`): default button and chip fill, hover fill, pressed fill and switch track.
- **Text** (`--hk-color-fg-default`, `-muted`, `-subtle`): default for content, muted for help text and metadata, subtle only for placeholders and timestamps. Subtle is never used for sentences.
- **Accent blue** (`--hk-color-accent-*`): the primary button, the user's own chat bubble, links, the focus ring, the icon of the selected nav item, citations. One primary button per view. Never as a large background wash.
- **Status** (`--hk-color-danger-*`, `-success-*`, `-warning-*`): only for state (errors, results, warnings), always paired with text or an icon, never color alone.
- **Filled fields and contrast:** a gray field on white is below the 3:1 non-text contrast ratio, so every field must keep a visible `<label>`; focus adds a 2px blue border and invalid fields a red one. This is a deliberate trade-off of the Toss-style look in light mode. In dark mode fields also get a 1px border (`--hk-color-border-field`) that meets 3:1, and panels, cards and overlays get a faint edge (`--hk-color-border-elevated`) because shadows do not show on dark backgrounds.
- **Lines**: almost none. `--hk-color-border-default` is a hairline for table rows only. Inputs have no resting border: they are gray filled shapes with a visible label, and get a 2px blue border on focus (red when invalid). `--hk-color-border-strong` is used by native checkboxes and radios.

All text pairs meet WCAG 2.2 AA (4.5:1) in both themes; `npm run check:contrast` enforces it in CI.

### Accent themes

The palette is small on purpose: 30 base colors (14 neutrals, 3 status hues, 5 accent families), muted and Pantone-inspired, with tints mixed from them. Never add colors in app code. The primary color comes from an accent theme. **Classic (a deep Classic Blue) is the default.** A product picks one theme for its brand with `<html data-accent="NAME">`; users may also switch it at runtime with `HK.accent.set("NAME")`. Accent themes are independent of light/dark mode (`data-theme`), so every theme works in both. Only the accent roles change (`--hk-color-accent-*`, `--hk-color-border-focus`, `--hk-color-fg-on-accent`); grays, status colors and layout stay the same, so a screen built with one theme is correct in all of them.

<!-- hk:accent-list:start -->
| `data-accent` | Light primary | Dark primary | Use |
| --- | --- | --- | --- |
| `classic` (default) | #1D4D87 | #4875AA | Default. Classic Blue, calm and trustworthy. General services. |
| `sage` | #41684F | #567C61 | Sage green. Calm, health, sustainability, finance. |
| `magenta` | #A23150 | #B9536B | Viva Magenta. Warm and expressive. Consumer, media. |
| `peri` | #5D57A4 | #706CB5 | Very Peri. Friendly violet-blue. Creative and AI tools. |
| `mocha` | #7A5341 | #916A58 | Mocha Mousse. Soft brown. Lifestyle, food, commerce. |
| `graphite` | #1F2123 | #E8EBEF | No hue, near-black accent. Developer and pro tools. |
<!-- hk:accent-list:end -->

Rules: pick the theme once per product, not per screen. Never mix accent themes on one page. Status colors (success green, danger red) stay fixed even under the green or pink theme. Do not invent new themes in app code; add them to `tokens/accents.tokens.json` in the hkaiservice repo, where the contrast gate checks them.

Status badges map to meaning, not to taste: `--success` done or healthy, `--warning` needs attention or waiting (「확인 필요」, 「초대 대기」), `--danger` failed or blocked, `--accent` new or highlighted, default (no modifier) neutral or in progress.

The YAML keys follow the DESIGN.md naming convention. In code, always use the CSS variable on the right:

<!-- hk:color-map:start -->
| DESIGN.md key (`colors.light.*` / `colors.dark.*`) | CSS variable |
| --- | --- |
| `canvas` | `var(--hk-color-bg-canvas)` |
| `surface` | `var(--hk-color-bg-surface)` |
| `sunken` | `var(--hk-color-bg-sunken)` |
| `muted` | `var(--hk-color-bg-muted)` |
| `field` | `var(--hk-color-bg-field)` |
| `control` | `var(--hk-color-bg-control)` |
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

- **body** 17px / 1.65 for chat, reading and input text. Hangul fills the em box, so line height is higher than typical Latin UI.
- **ui** 15px / 1.5 for nav, tables and help text. **label** is the same size at weight 600 (buttons, form labels, card titles).
- **title** 26px / bold for the single page title. **heading** 20px / bold for panel titles, dialogs and empty states.
- **caption** 13px for badges, timestamps and nav group labels, never for paragraphs.
- **display** 32px / bold appears only on onboarding screens.
- Key numbers (amounts, counts) use `.hk-card__value` (title size, bold, tabular figures).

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

Weights: 400 body, 500 nav and table headers, 600 buttons and labels, 700 titles, headings and key numbers. Do not bold body sentences except a short key phrase in an AI answer. Letter spacing is always 0. `word-break: keep-all` is set globally so Korean wraps between words.

## Layout

Spacing uses a 4px grid (`--hk-space-1` = 4px … `--hk-space-16` = 64px). Common rhythm: 24px padding inside a panel (20px on narrow screens), 16px between panels, 12px between list rows. Page content sits in `.hk-content`, max 960px wide, centered in main; long text is limited to `--hk-shell-prose-max` (672px).

Page structure: page header (title, description, actions) directly on the canvas, then one `.hk-panel` per section. Tables, lists and forms go inside panels and lose their own background. Key numbers can sit above the panels as a row of `.hk-card`s in a `.hk-grid` (at most four).

### Density

Two densities share every token name. **Comfortable** (default) suits consumer services and forms: the sizes below. **Compact** (`<html data-density="compact">`) suits tools that keep many live objects on screen, such as agent dashboards, job queues and admin lists: body 14px, UI 13px, title 18px, 36px buttons, 196px sidebar, tighter spacing. Touch screens keep 40px+ controls in compact. Pick one density per product (dense tools start from `template-workbench/`, which is compact); users may switch it in settings with `HK.density`. Independently, users can scale text with `HK.textSize` (작게/보통/크게). See `@docs/theming.md`.

Controls are large: 44px buttons (`--hk-size-control-md`), 52px inputs and dialog buttons (`--hk-size-control-lg`), 36px small buttons (`.hk-btn--sm`) for secondary actions in panel headers and toolbars (44px on touch screens). Prefer lists and tables over grids of cards for data. Use `.hk-stack`, `.hk-cluster` and `.hk-grid` utilities for simple arrangement.

## App Shell

The shell is the contract that every page follows. Full spec with markup and ARIA: `@docs/shell.md`. Copyable skeleton: `@examples/starter.html`.

```
Wide ≥1200px                      Medium 900–1199px          Compact <900px
┌────────┬──────────────┬───────┐ ┌──────────────┬───────┐  ┌──────────────┐
│Sidebar │ Main         │ Chat  │ │☰ Main        │ Chat  │  │☰ Main        │
│ 256px  │ fluid        │ 384px │ │ fluid        │ 336px │  │              │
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
- State is set by `hk.js` through attributes on `.hk-shell` (`data-sidebar`, `data-chat`, `data-drawer`, `data-sheet`, `data-detail`). Do not toggle classes yourself.

**Detail variant.** When the right column shows the selected object rather than an assistant (an agent's conversation, a ticket, a document), use `data-hk-right="detail"`: sidebar | list (resizable, 480px; 420px compact) | `<section class="hk-detail">`. The app opens it with `HK.openDetail()`. On phones the detail is a full-screen view with a back button. A product chooses **chat or detail** for the right column, never both. Example: `@examples/workbench.html`; patterns: `@docs/patterns/workbench.md`.

**Frameworks.** `hk.js` works with React, Vue and other SPAs: `HK.init()` is safe to call repeatedly and markup rendered later is initialised automatically.

## Elevation & Depth

Depth is tonal: white surfaces on a gray canvas, gray fields on white surfaces. There are two shadow tokens. `--hk-shadow-overlay` is for things that float above the page: the drawer, the mobile chat sheet, dialogs, menus, the command palette, tooltips, toasts, and a hovered object card. `--hk-shadow-raised` is a subtle lift for clickable objects that sit on the canvas: object cards (`.hk-card--object`), the detail pane and toolbar fields. Static panels, buttons and inputs inside panels have no shadow and no border.

## Shapes

Corners are generously rounded and consistent by size: 8px for small marks (badges, small buttons, segmented tab items), 12px for controls (buttons, inputs, nav items, menu items), 20px for containers (panels, cards, messages, banners, code), 24px for the chat pane, composer, dialogs and the mobile sheet, full for icon buttons, avatars, switches, chips and citations. Do not mix sharp and rounded corners in one view.

## Motion

Motion only answers a user action. Hover and press transitions take 120ms; menus and toasts 180ms; the drawer and sheet 260ms with decelerating easing on enter and accelerating on exit. Nothing animates on page load, nothing loops except loading indicators, and no element moves for decoration. With `prefers-reduced-motion: reduce` all duration tokens become 0ms.

Streaming answers render in small batches (every 30–60ms), not per character, with a pulsing blue dot after the text while `aria-busy="true"`.

## Voice & Content Strategy

- **Rule:** the screen shows, it does not explain. Keep a sentence only where the user would make a real mistake without it, and then only the most critical consequence. Full rules and before/after examples: `@docs/patterns/copy.md`.
- **Tone:** polite, short, specific, plain words. Statements use 합니다체 (「저장했습니다」). Requests use 「-해 주세요」, confirmation questions use 「-할까요?」. 해요체 is acceptable for consumer products; pick one register per product and keep it. No exclamation marks, no marketing phrases, no emoji.
- **Labels:** buttons name the action as object + verb: 「문서 올리기」, 「변경 사항 저장」, 「삭제」. Never 「확인」/「Submit」 when a specific verb exists. Dialog buttons repeat the action: 「취소」 + 「삭제」.
- **Errors:** say what to fix or do next: 「파일을 읽지 못했습니다. 암호를 해제한 뒤 다시 올려 주세요.」 Never blame the user, never show raw error codes alone.
- **Empty states:** the action that fills the section (icon + button), no sentence. A search with no result: 「결과 없음」 + the way out (「필터 해제」). Never a dead end.
- **Suggested prompts** (`.hk-chip` in chat) are written in the user's own voice, e.g. 「이탈률 차이 원인 찾아줘」.
- **AI answers:** lead with the answer, then the evidence. Cite sources with numbered `.hk-cite` marks. Say plainly what the assistant could not check.
- **Numbers and dates:** `2026-11-27 18:40` in tables, relative time (「3분 전」) in feeds, thousands separators, units after a space where Korean style allows (「71억 원」).
- **Capitalization (Latin):** sentence case everywhere. No ALL-CAPS labels.

## Components

Each component has a doc with when to use, markup, states, accessibility and incorrect/correct examples. Read the doc before using a component.

- **Button** → `@docs/components/button.md`: `.hk-btn`, `--primary`, `--danger`, `--danger-subtle`, `--ghost`, `--icon`, `--sm`, `--lg`, `--block`; `.hk-actions` for form actions.
- **Form fields** → `@docs/components/form.md`: `.hk-field`, `.hk-label`, `.hk-input`, `.hk-textarea`, `.hk-select`, `.hk-check`, `.hk-switch`, `.hk-switch--row` (settings rows), `.hk-help`, `.hk-error-text`.
- **Navigation** → `@docs/components/nav.md`: `.hk-nav`, `.hk-nav__item`, `.hk-nav__label`.
- **Panel, card and list** → `@docs/components/card-list.md`: `.hk-panel`, `.hk-card`, `.hk-list`.
- **Table** → `@docs/components/table.md`: `.hk-table-wrap`, `.hk-table`.
- **Feedback** → `@docs/components/feedback.md`: `.hk-banner`, `.hk-badge`, `HK.toast()`, `.hk-empty`, `.hk-skeleton`, `.hk-spinner`.
- **Overlays** → `@docs/components/overlays.md`: `.hk-dialog`, `.hk-menu`, `data-hk-tooltip`.
- **Theme pickers** → `@docs/theming.md`: `.hk-swatches`, `.hk-swatch`, `.hk-segmented`, `data-hk-accent`, `data-hk-mode`.
- **Object cards and boards** → `@docs/components/object-card.md`: `.hk-card--object` (`data-status` bar, `.hk-card__open`, `__top`, `__quote`, `__tags`), `.hk-tag`, `.hk-board`, `.hk-dot`, `.hk-badge[data-status]`, `.hk-chip__count`, `.hk-reveal`.
- **Command palette and shortcuts** → `@docs/components/palette.md`: `.hk-palette[data-hk-palette]`, `HK.shortcuts`, `.hk-kbd-hint`.
- **Toolbar and setting rows** → `@docs/components/form.md`: `.hk-toolbar`, `.hk-settings`, `.hk-setting`.
- **Layout utilities** → `@docs/components/layout.md`: `.hk-stack`, `.hk-cluster`, `.hk-grid`, `.hk-gap-*`, `.hk-spacer`, `.hk-actions`, `.hk-section`, text helpers, `.hk-visually-hidden`.
- **Tabs** → `@docs/components/tabs.md`: `[data-hk-tabs]`, `.hk-tabs__*`.
- **Chat** → `@docs/components/chat.md`: `.hk-msg`, `.hk-typing`, `.hk-steps`, `.hk-approval`, `.hk-queue`, `.hk-msg--queued`, `.hk-composer__status`, `data-hk-copy`, `.hk-prose`, `.hk-code`, `.hk-tool`, `.hk-cite`, `.hk-sources`, `.hk-chip`, `.hk-composer`.

Icons are inline SVG line icons on a 24px grid, `stroke: currentcolor`, 1.75 stroke, sized with `.hk-icon` (20px) or `.hk-icon--sm` (16px). The examples include a sprite (`@examples/icons.svg`) that the build inlines into each page; copy the `<svg style="display:none">` block from `examples/starter.html` into your page. Lucide matches the style if you need more.

<!-- hk:icon-list:start -->
Available icons (`<use href="#i-NAME"/>`): `menu`, `panel-left`, `panel-right`, `x`, `arrow-up`, `stop`, `plus`, `home`, `folder`, `file`, `chart`, `settings`, `search`, `chevron-up`, `chevron-down`, `moon`, `check`, `alert`, `info`, `copy`, `refresh`, `paperclip`, `message`, `users`, `more`, `upload`, `arrow-left`, `terminal`, `note`, `server`, `bot`, `gauge`, `image`, `maximize`.
<!-- hk:icon-list:end -->

## Do's and Don'ts

- Do use only `var(--hk-*)` tokens for color, spacing, type, radius, shadow and motion. If a value is missing: in an app, ask the user; in the hkaiservice repo, add a token in `tokens/` and rebuild. Never inline hex, rgb or px colors.
- Do use `.hk-btn--primary` for the one main action in a view. A dialog is its own view and may have its own primary. Everything else is a default, ghost or icon button.
- Do confirm destructive actions with a `<dialog>` whose action button is `.hk-btn--danger`, even when the action starts from a menu. On the page itself, the button that opens it is `.hk-btn--danger-subtle`. Confirm dialogs have no close icon.
- Do lay out settings as full-width rows (`.hk-setting`, or `.hk-switch--row` for a lone switch): label and description left, the control right.
- Don't use gradients (backgrounds, text, borders), glow, glassmorphism, blur or decorative shadows.
- Do group each page section in one `.hk-panel` on the canvas. Never nest panels or cards. Use `.hk-card` only for a row of key numbers or a collection of similar objects. Prefer `.hk-list` and `.hk-table` for data.
- Don't put form fields, lists or tables directly on the canvas; they belong in a panel, dialog or the chat pane. The one exception is a list's search and filter row: wrap it in `.hk-toolbar`, which gives its fields a surface and an edge.
- Do show live status the same way everywhere: `data-status="running|attention|error|idle|success"` on `.hk-dot`, `.hk-badge`, `.hk-chip` or `.hk-card--object`, always with a text label (실행 중, 확인 필요, 오류, 대기, 완료).
- Do make hover-only actions (`.hk-reveal`) also appear on keyboard focus and always on touch screens.
- Do show errors inline next to the control that failed. Use a toast only to confirm something that succeeded out of view.
- Don't draw lines to separate things. Use a panel, spacing, or the canvas/surface contrast.
- Don't use emoji as icons or in UI copy. Icon-only buttons need `aria-label`.
- Don't add hero sections, feature grids, testimonials, pricing blocks or marketing CTAs inside the app shell.
- Don't use ALL-CAPS labels, eyebrow text above headings, "→" in button labels, or numbered markers for things that are not a sequence.
- Don't put sparkle icons or "AI" badges on every AI feature. The assistant lives in the chat pane; that is enough.
- Do keep body text at 17px and UI text at 15px in comfortable density. For dense tools switch the whole product to compact density; don't shrink individual components.
- Do show status with shape, color and a short text label together, never color alone: `.hk-dot` and `.hk-badge[data-status]` draw a different shape per status (ring, bullseye, circle, triangle, diamond).
- Do apply a change at once and offer 「실행 취소」 (`HK.toast(text, { action })`) when it can be restored. Use a confirm dialog only for what cannot be undone.
- Do keep view state in the address when a link should return to it: `data-hk-url="tab"` on tabs.
- Do keep every control at least 24px (44px on phones) in both directions, and give icon-only buttons an `aria-label`.
- Don't add helper sentences, descriptions under every setting, or "없습니다" lines. Delete any sentence the title, label or control already says.
- Do keep the shell structure from `@examples/starter.html` (chat) or `@examples/workbench.html` (detail). Don't reorder the panes, don't move chat to the left, don't add a top navbar.
- Don't animate status with moving gradients or blur; a static colored bar and a pulsing dot are enough.
- Do test at 1440px, 1024px and 390px wide, in light and dark, and on an iPhone (Safari): fields must not zoom on focus, nothing may scroll sideways, the page must be exactly one screen tall, and every control must be at least 44px on touch.
- Do keep the phone meta tags from the starter (`theme-color` for light and dark, `viewport-fit=cover`).
