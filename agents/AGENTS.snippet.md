<!-- hkaiservice: paste this block into your app's AGENTS.md (or CLAUDE.md). Keep it short; it is always loaded. -->
## UI: hkaiservice design system

This app uses the hkaiservice design system. Explore the project first, then read these files before writing or changing UI. Prefer them over memory.

- Spec and rules: `node_modules/hkaiservice/DESIGN.md` (the brief; do not invent a new look)
- Shell contract: `node_modules/hkaiservice/docs/shell.md` · themes: `node_modules/hkaiservice/docs/theming.md` · start new screens from `node_modules/hkaiservice/examples/starter.html`
- Components: `node_modules/hkaiservice/docs/components/{button,form,nav,card-list,table,feedback,overlays,tabs,chat}.md`
- Page recipes: `node_modules/hkaiservice/docs/patterns/{page,settings,list-detail,ai-chat}.md`
- Tokens: `node_modules/hkaiservice/docs/tokens.md` (`--hk-*` CSS variables)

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
