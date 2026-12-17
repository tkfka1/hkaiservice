# AGENTS.md: working on the hkaiservice repository

Rules for agents editing this repo. Apps that *use* hkaiservice should paste `agents/AGENTS.snippet.md` into their own AGENTS.md instead.

## Commands

- `npm run build`: tokens → `dist/`, sync `DESIGN.md` front matter, `docs/tokens.md`, and the icon sprite in example pages.
- `npm test`: generated files are fresh, WCAG contrast, every class documented, copy lint on the example pages (`scripts/check-copy.mjs`), Stylelint, `design.md lint`.
- `npm run serve` then `npm run test:e2e`: Playwright checks (suites in `scripts/e2e/`: shell, edge, sheet, themes, workbench, quiet, ios (WebKit; skipped where WebKit cannot run); run one with `node scripts/e2e/run.mjs workbench`). Screenshots go to `screenshots/`.
- Build code: `scripts/build.mjs` orchestrates; `scripts/lib/` holds tokens, token outputs, CSS/JS bundling, DESIGN.md generation and the page/template generators.

Run `npm run build && npm test` before every commit. CI fails if `dist/` or generated docs are stale.

## Sources of truth

| Change | Edit | Never edit |
| --- | --- | --- |
| A color, size, font, motion value | `tokens/*.tokens.json` (DTCG 2025.10) | `dist/tokens.css`, the YAML front matter in `DESIGN.md`, `docs/tokens.md` |
| Component or shell CSS | `src/css/base.css`, `src/css/components/*.css`, `src/css/shell.css`, `src/css/mobile.css` (iOS and phone rules), `src/css/utilities.css` | `dist/hkaiservice.css` |
| Behavior | `src/js/*.js` (ES modules, one per feature; `index.js` wires them) | `dist/hk.js` (bundled by esbuild) |
| Icons | `examples/icons.svg` | the sprite between `<!-- hk:icons:start/end -->` |
| Design rules and prose | `DESIGN.md` body (below the front matter) | — |

## Conventions

- CSS custom properties: `--hk-<category>-<role>`; classes: `.hk-<block>__<element>--<modifier>`; behavior hooks: `data-hk-*`. No other prefixes.
- `src/css` must not contain raw colors, gradients, font families, numeric z-index or numeric font weights. Stylelint enforces it. Add a token instead.
- New semantic colors need light and dark values and an entry in `scripts/check-contrast.mjs`.
- Layer order: `hk.tokens, hk.base, hk.components, hk.shell, hk.utilities`. Shell rules intentionally override components.
- A new component needs: CSS in the matching `src/css/components/*.css` file (cascade order is listed in `scripts/lib/bundle.mjs`), an example in `examples/components.html`, a doc in `docs/components/<name>.md` (template: Use when / Markup / Variants and states / Accessibility / Incorrect / Correct), and a line in the Components section of `DESIGN.md`.
- UI copy in examples is Korean, 합니다체, labels that name the action (「변경 사항 저장」). No emoji. Examples hold no explanatory sentences: see `docs/patterns/copy.md`; `npm run check:copy` enforces the checkable part.
- Keep the shell contract in `docs/shell.md` stable; changes to it are breaking and need a CHANGELOG entry.

## Don't

- Don't add dependencies to the published CSS/JS. Dev tools only.
- Don't add a framework (React, Tailwind) to this package. Adapters go in separate folders.
- Don't add gradients, glass effects, decorative shadows, or display fonts. See "Do's and Don'ts" in `DESIGN.md`.
