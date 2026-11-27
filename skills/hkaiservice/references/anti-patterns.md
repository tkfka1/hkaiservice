# Anti-patterns

What makes AI-generated UI look generic, and what hkaiservice does instead. Each line: don't → do.

## Visual

- Purple/indigo-to-blue gradients, gradient text, glow → flat `--hk-color-*` fills; one blue accent for the primary action and focus only.
- Glassmorphism, `backdrop-filter: blur`, translucent cards → opaque surfaces: canvas, surface, sunken.
- Every section in a rounded card with a soft shadow ("card soup") → sections separated by headings and spacing; cards only for repeated items; no shadow on cards.
- Cards inside cards → one level; use `.hk-list` rows inside a card if needed, or drop the outer card.
- A rounded-square icon tile above every heading → no decorative icons; icons only where they aid scanning (nav, list rows, status).
- Emoji as icons or in copy (🚀 ✨ 📊) → inline SVG `.hk-icon` or nothing.
- Sparkle icons and "AI" badges on every feature → the assistant lives in `.hk-chat`; no badge needed.
- Cream background with terracotta accent, or black with acid green → hkaiservice neutrals and blue. The palette is fixed.
- Huge hero headings in app screens → `--hk-text-title` (22px) for the page title.
- Mixed corner radii → radius by size: controls 8px, containers 12px, dialogs 16px.

## Layout

- Centered hero + three feature cards + CTA inside an app → task-first content: page header, then the data or form.
- Top navbar added on top of the sidebar → navigation lives in `.hk-sidebar` only.
- Floating chat bubble in the corner → chat lives in `.hk-chat`; on mobile it docks at the bottom.
- Dashboards made of eight equal stat cards → one table or list with the numbers people act on.
- Content width stretched across 1600px → `.hk-content` caps at 960px.

## Typography and copy

- ALL-CAPS eyebrow labels and tracked letter spacing → sentence case, letter spacing 0, `.hk-nav__label` for groups.
- Bold 700 Hangul headings → weight 600.
- 12px body text to fit more → 16px reading text, 14px UI text.
- 「확인」/「Submit」/「Click here」 → a label that names the action: 「변경 사항 저장」, 「프로젝트 만들기」.
- "→" appended to buttons, numbered 01/02/03 markers on non-sequences → plain labels.
- "Oops! Something went wrong 😢" → 「저장하지 못했습니다. 네트워크 연결을 확인한 뒤 다시 시도해 주세요.」
- Marketing tone ("강력한", "혁신적인", "손쉽게") → plain description of what happens.

## Motion

- Fade-and-slide-up on every section at page load → nothing animates on load.
- Looping shimmer and pulsing glows → skeleton pulse only while loading; spinners only for actions in progress.
- Per-character typewriter streaming → batch updates every 30–60ms.

## Code

- Inline `#hex`, `rgb()`, `px` font sizes, `z-index: 9999` → tokens.
- Rebuilt buttons from `<div onclick>` → `<button class="hk-btn">`.
- Custom modal with a `div` overlay → `<dialog class="hk-dialog">` + `data-hk-dialog-open`.
- `user-scalable=no` in the viewport meta → never disable zoom.
