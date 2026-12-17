<!-- hkaiservice (CDN install): paste into your app's AGENTS.md or CLAUDE.md. Docs are read by URL; fetch them before writing UI. -->
## UI: hkaiservice design system (workbench: compact density, list | detail shell)

This app uses the hkaiservice design system. Explore the project first, then fetch these files before writing or changing UI. Index of all docs: https://raw.githubusercontent.com/tkfka1/hkaiservice/v0.6.0/llms.txt Prefer them over memory.

- Spec and rules: `https://raw.githubusercontent.com/tkfka1/hkaiservice/v0.6.0/DESIGN.md` (the brief; do not invent a new look)
- CSS/JS: `https://cdn.jsdelivr.net/gh/tkfka1/hkaiservice@v0.6.0/dist/hkaiservice.css` and `.../dist/hk.js` (plus the Pretendard CDN stylesheet)
- Shell contract: `https://raw.githubusercontent.com/tkfka1/hkaiservice/v0.6.0/docs/shell.md` · themes: `https://raw.githubusercontent.com/tkfka1/hkaiservice/v0.6.0/docs/theming.md` · start new screens from `https://raw.githubusercontent.com/tkfka1/hkaiservice/v0.6.0/examples/starter.html`
- Components: `https://raw.githubusercontent.com/tkfka1/hkaiservice/v0.6.0/docs/components/<name>.md (button, form, nav, card-list, table, feedback, overlays, tabs, chat)`
- Page recipes: `https://raw.githubusercontent.com/tkfka1/hkaiservice/v0.6.0/docs/patterns/<name>.md (page, settings, list-detail, ai-chat)`
- Tokens: `https://raw.githubusercontent.com/tkfka1/hkaiservice/v0.6.0/docs/tokens.md` (`--hk-*` CSS variables)

Hard rules:
- Every page uses the shell: `.hk-sidebar` (nav only) | `.hk-main` (content in `.hk-content`) | `.hk-chat` (assistant). Mobile: hamburger drawer, chat docked at the bottom. No top navbar, no second chat surface.
- Shell: right column is chat (default) or a detail pane (`data-hk-right="detail"`, see docs/patterns/workbench.md). Dense tools use `<html data-density="compact">`.
- Theme: set `data-accent` on `<html>` once (classic, sage, magenta, peri, mocha, graphite; see docs/theming.md). Never hardcode the accent color.
- Only `var(--hk-*)` for color, spacing, type, radius, shadow, motion. Missing value: ask, do not inline hex/px colors.
- Use existing `.hk-*` classes and `data-hk-*` hooks; check the component doc before inventing markup.
- One `.hk-btn--primary` per view. No gradients, glass, emoji icons, nested cards, ALL-CAPS labels, or marketing sections.
- Korean UI copy: 합니다체, labels that name the action (「변경 사항 저장」, not 「확인」), errors say what to fix. The screen shows, it does not explain: no helper sentences, no 「없습니다」 lines, empty states are an icon and the action. Status uses shape + color + label. Undoable changes get a 「실행 취소」 toast. Rules: docs/patterns/copy.md.
- Check results at 1440px and 390px wide, light and dark.

For step-by-step procedures (build a screen, review against the system) use the `hkaiservice` skill if installed.
<!-- /hkaiservice -->
