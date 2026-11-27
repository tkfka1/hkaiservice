# hkaiservice tokens and stack

Recommendation for the public base design system. Korean-first shell (sidebar | main | chat). Consumed by people and by coding agents. No component library in this layer.

## Decision

Author tokens as DTCG 2025.10 JSON (Format + Color + Resolver). Build them with Terrazzo 2.x (`@terrazzo/cli` + `@terrazzo/plugin-css`). Publish one CSS file of custom properties. Agents and apps copy `var(--hk-…)`. Do not make Tailwind, React, or a component kit the source of truth.

Consumers install a prebuilt package and do not run the token build. The build exists so one JSON source can emit CSS, a JSON dump, and a contrast report. That is not a runtime.

| Option | Use it? | Why |
| --- | --- | --- |
| DTCG 2025.10 JSON | Yes, source | Stable CG report (28 Oct 2025). Three modules: Format, Color, Resolver. Vendor-neutral. Figma, Tokens Studio, Penpot, Style Dictionary, and Terrazzo track it. Not a W3C Recommendation. |
| Terrazzo 2.x | Yes, builder | Documents `.resolver.json` (`version` must be `2025.10`), OKLCH color objects, and CSS “permutations” that wrap each mode in any selector. `tz check` validates the spec. MIT. WordPress Gutenberg builds tokens with `@terrazzo/*` 2.4. |
| Style Dictionary v5 | Not yet | v4+ reads `$value` / `$type` / `$description`. Official docs still say full 2025.10 support is unfinished. GitHub issue #1590 (opened 4 Nov 2025, still open) tracks color, duration, and especially resolvers. Revisit when that issue closes. Token JSON stays builder-agnostic. |
| Plain CSS variables | Yes, runtime | One import works in HTML, React, or anything else. Agents copy a name, not a framework. |
| Tailwind v4 | Optional adapter | `@theme` both defines a variable and generates utilities, and those declarations must be top-level, so they cannot live inside a dark-mode selector. Use `@theme inline` only to point utilities at the already-emitted `--hk-*` variables. Terrazzo’s Tailwind plugin bakes raw colors into `@theme`; do not use that output as the theme switch. |
| Radix Primitives / Base UI | Later, not here | Behavior (dialog, menu, focus) is useful, but it locks React. shadcn’s new projects moved to Base UI after its 1.0 (Dec 2025). A future `@hkaiservice/react` can wrap Base UI. The base package must stay copyable CSS. |
| Zero-build authoring | No | DTCG JSON is not CSS. Zero-build applies to consumers: ship `dist/tokens.css`. |
| Storybook | Not for v1 | Storybook pays off once there are components. Agents read Markdown better than an iframe app. |

## Tiers and names

Three tiers. UI code may use semantic tokens only. Primitives are for token authors. Component tokens exist only when a semantic token cannot say it (shell geometry).

DTCG path `color.bg.canvas` becomes `--hk-color-bg-canvas`. Prefix `--hk-` so the file can be imported next to shadcn or Primer without collisions. Groups are lowercase, dot-separated. CSS is the same path, kebab-case. `$description` on every semantic token. Aliases use `{color.blue.9}`, not a second hex.

Borrow the idea, not the string, from systems agents already know:

- Primer: base (raw) → functional (role) → component. Property is always in the name (`bgColor`, `borderColor`).
- Polaris: `--p-color-bg-surface`, role then element, not hue.
- Radix Colors: 12 steps with fixed jobs (1–2 backgrounds, 3–5 fills, 6–8 borders, 9–10 solids, 11–12 text). Steps 11 and 12 target APCA Lc 60 and Lc 90 on a step-2 background. Do not import `@radix-ui/colors`. Radix says the scales are not meant to be recolored, and agents will paste `--blue-9` into product UI.
- shadcn: `--background`, `--foreground`, `--primary` in OKLCH, light on `:root`, dark on `.dark`, mapped through `@theme inline`. Those names are too bare for a shared package. Ship an optional `compat/shadcn.css` that aliases them to `--hk-*`. Do not import it by default.

Public pattern: `{category}.{property}.{role}.{state?}`.

```json
{
  "color": {
    "bg": {
      "canvas": { "$type": "color", "$value": "{color.neutral.1}", "$description": "App background behind sidebar, main, and chat." }
    }
  }
}
```

Color `$value` is the 2025.10 object, not a hex string: `{ "colorSpace": "oklch", "components": [0.985, 0.004, 260], "alpha": 1 }`. The CSS plugin emits `oklch(…)`.

## Resolver

`hkaiservice.resolver.json`, `"version": "2025.10"`. One set, `foundation` (primitives, semantic aliases, type, space, motion). Two modifiers, orthogonal:

- `theme`: `light` (default), `dark`. Each context is a file of alias overrides, not a copy of every token.
- `density`: `compact`, `default`, `comfortable`. Overrides control size, sidebar width, and page padding only. Does not rescale type.

`resolutionOrder`: foundation, then theme, then density. Reduced motion is a CSS media query over the duration tokens, not a third modifier, so color files are not duplicated.

Terrazzo permutations (shape from the CSS plugin docs):

- default input `{}` → `:root { color-scheme: light dark; …light values }`
- `{ theme: "dark" }` → both `@media (prefers-color-scheme: dark)` on `:root:not([data-theme="light"])` and `[data-theme="dark"]`
- `{ theme: "light" }` → `[data-theme="light"]` with `color-scheme: light` (explicit override of a dark OS)
- density inputs → `[data-density="compact"]` and `[data-density="comfortable"]`

`light-dark()` is Baseline 2024 (Chrome 123, Firefox 120, Safari 17.5). It returns the first color when `color-scheme` computes to light and the second when it computes to dark, so a `data-theme` toggle can drive it. It accepts colors only, not sizes. Prefer selector permutations from the build so density and motion stay one mechanism. Use `light-dark()` only in a hand-written exception. Always set `color-scheme` so controls and scrollbars match.

## Color targets

Accent hue 255 (blue). Neutrals share hue 260–262 so the shell does not look purple-gray next to the accent. Text and input borders must pass WCAG 2.2 AA: 4.5:1 for text under 24px (or under ~18.5px bold), 3:1 for large text and for non-text boundaries (SC 1.4.3, 1.4.11). APCA is not the conformance test. Use it as a second look; Radix’s Lc 60 / Lc 90 are the reference floors, not a pass rule.

Ratios below were computed from the CSS Color 4 OKLab matrices to linear sRGB, then WCAG relative luminance, channels clipped to 0–1. CI must recompute with `colorjs.io` (the library Terrazzo uses) and fail the build. Do not round a 4.49 up to 4.5.

| Token | Light | Dark | Check |
| --- | --- | --- | --- |
| `color.bg.canvas` | `oklch(0.985 0.004 260)` | `oklch(0.18 0.015 262)` | — |
| `color.bg.surface` | `oklch(1 0 0)` | `oklch(0.22 0.016 262)` | cards, main |
| `color.bg.sunken` | `oklch(0.965 0.008 260)` | `oklch(0.15 0.014 262)` | sidebar |
| `color.fg.default` | `oklch(0.28 0.03 262)` | `oklch(0.95 0.01 260)` | 14.0:1 light, 16.3:1 dark on canvas |
| `color.fg.muted` | `oklch(0.42 0.03 262)` | `oklch(0.78 0.02 262)` | 8.1:1 / 9.4:1 |
| `color.fg.subtle` | `oklch(0.55 0.02 262)` | `oklch(0.72 0.02 262)` | light 4.65:1, AA not AAA. Not for body copy |
| `color.accent.bg` | `oklch(0.48 0.14 255)` | `oklch(0.72 0.13 250)` | — |
| `color.accent.fg` | `oklch(0.99 0.005 255)` | `oklch(0.18 0.03 255)` | 6.4:1 / 7.6:1 on accent.bg |
| `color.border.focus` | same as accent.bg | same | 6.3:1 / 7.6:1 on canvas. 2px outline |
| `color.border.default` | `oklch(0.64 0.015 260)` | `oklch(0.55 0.02 262)` | inputs. Light ~3.2:1. Dark 3.9:1 |
| `color.border.subtle` | `oklch(0.86 0.01 260)` | `oklch(0.38 0.02 262)` | ~1.5:1. Dividers only, never the only input boundary |
| `color.danger.bg` | `oklch(0.52 0.18 25)` | `oklch(0.72 0.16 25)` | light + near-white fg ~5.9:1 |
| `color.success.bg` / `.fg` | `oklch(0.52 0.14 145)` / near-white | lighter solid / dark fg | light pair ~5.0:1 |
| `color.warning.bg` / `.fg` | `oklch(0.75 0.14 85)` / `oklch(0.25 0.04 85)` | keep dark fg | dark-on-amber ~7.1:1. Never white on this yellow |

Also emit `color.fg.on-accent`, `color.danger.fg`, `color.success.fg`, `color.warning.fg` as aliases of the foregrounds above. Status must not depend on hue alone (icon or text as well).

Primitive ramps stay in `primitives.css`, excluded from the default import: neutral and blue steps 1–12 named by Radix jobs, plus red, green, and amber solids. Product CSS does not reference them.

## Space, radius, density, motion, shell

Space base is 0.25rem (4px at a 16px root). Tokens: `space.0` 0, `1` 0.25rem, `2` 0.5rem, `3` 0.75rem, `4` 1rem, `5` 1.25rem, `6` 1.5rem, `8` 2rem, `10` 2.5rem, `12` 3rem, `16` 4rem. Use rem so WCAG 1.4.4 text resize scales layout.

Radius: `sm` 0.25rem, `md` 0.5rem (inputs, buttons), `lg` 0.75rem (cards, bubbles), `xl` 1rem (sheets), `full` 999px.

Density only changes these (default / compact / comfortable):

- `size.control`: 2.25rem / 2rem / 2.75rem (36 / 32 / 44px)
- `space.page`: `space.4` / `space.3` / `space.6`
- `shell.sidebar.width`: 15rem / 12.5rem / 17.5rem
- `shell.item.height`: same as `size.control`

44px matches WCAG 2.2 SC 2.5.5 (AAA). The AA minimum (2.5.8) is 24px, so compact 32px still clears AA. Mobile chat targets use comfortable.

Motion, DTCG `duration` and `cubicBezier`:

- `duration.fast` 120ms, `duration.base` 180ms, `duration.slow` 280ms (drawer)
- `ease.standard` `[0.2, 0, 0, 1]`, `ease.enter` `[0, 0, 0.2, 1]`, `ease.exit` `[0.4, 0, 1, 1]`
- `@media (prefers-reduced-motion: reduce)` sets the three durations to `0ms`

Shell component tokens (semantic colors still do the paint):

- `shell.sidebar.width` 15rem, `shell.chat.width` 22.5rem, `shell.header.height` 3.5rem
- `shell.chatbar.height` 4rem (mobile bottom composer)
- `z.sticky` 10, `z.drawer` 20, `z.modal` 30, `z.toast` 40 (`$type`: number)

Shadow: one `shadow.overlay` composite (DTCG shadow type) for drawers and menus. No elevation scale.

## Korean type

Family, in this order, from the Pretendard README (“same environment anywhere”): `"Pretendard Variable", Pretendard`, then `-apple-system`, `BlinkMacSystemFont`, `system-ui`, `Roboto`, `"Helvetica Neue"`, `"Segoe UI"`, `"Apple SD Gothic Neo"`, `"Noto Sans KR"`, `"Malgun Gothic"`, emoji fonts, `sans-serif`.

Pretendard (Kil Hyung-jin) is Inter + Source Han Sans + M PLUS 1p, 9 weights plus a variable axis. It is SIL OFL, including commercial use. Do not relicense the font as MIT and do not vendor the files into this package. Depend on the `pretendard` npm package or the jsDelivr dynamic-subset CSS (`Pretendard Variable`). Full CJK files are large.

Pretendard’s own note: no extra letter-spacing, scaling, or optical size. Set `letter-spacing: 0`. Headings use weight 600, not 700 (Hangul at 700 looks blunt). Labels 500, body 400.

`html { lang: ko }` is a document concern, but the CSS base is:

```css
:root {
  font-family: var(--hk-font-family-sans);
  font-size: 100%;
  line-height: var(--hk-line-height-body);
  word-break: keep-all;
  overflow-wrap: break-word;
  line-break: strict;
}
```

`word-break: keep-all` stops breaks inside CJK words and leaves non-CJK as `normal` (MDN). W3C i18n (25 Apr 2023) notes it is the suitable Korean setting. `overflow-wrap: break-word` still breaks long URLs and tokens. `line-break: strict` keeps punctuation from hanging at line starts.

Hangul fills the em box, so a Latin line-height of 1.3–1.4 is tight (CJK issues in other products show clipping under ~1.4). These are design choices, not a W3C numeric requirement:

| Token | Size | Line-height | Use |
| --- | --- | --- | --- |
| `font.caption` | 0.75rem (12px) | 1.5 | meta only, never paragraphs |
| `font.meta` | 0.8125rem | 1.5 | timestamps |
| `font.secondary` | 0.875rem | 1.55 | compact UI, sidebar labels |
| `font.body` | 1rem | 1.7 | default reading, chat |
| `font.body-lg` | 1.125rem | 1.7 | lead |
| `font.title-sm` | 1.25rem | 1.45 | section |
| `font.title-md` | 1.5rem | 1.35 | page title. Large-text contrast (3:1) starts near 24px |
| `font.title-lg` | 1.875rem | 1.3 | marketing only |

Root stays 16px. Do not set a 14px body to look “app-like”; Hangul detail dies there.

## Repo, package, docs, license, CI

```
tokens/
  foundation/*.tokens.json
  theme/light.tokens.json
  theme/dark.tokens.json
  density/*.tokens.json
  hkaiservice.resolver.json
dist/                  # committed, generated
  tokens.css           # default import, semantic + shell
  primitives.css       # not default
  tokens.json          # resolved dump for agents
  compat/shadcn.css
docs/tokens.md         # same names, one table
terrazzo.config.ts
package.json           # name @hkaiservice/tokens
LICENSE                # MIT
.github/workflows/tokens.yml
```

`package.json` exports `"./css"`, `"./primitives.css"`, `"./json"`, `"./compat/shadcn.css"`. `"sideEffects": ["**/*.css"]`. `"files"` includes `dist` and `tokens` so agents can read the JSON without the CSS. No React, no Tailwind, no font files in `dependencies`. `@terrazzo/cli` and `@terrazzo/plugin-css` are devDependencies.

Tailwind consumers add a five-line adapter, by hand or generated, using documented namespaces only:

```css
@import "tailwindcss";
@import "@hkaiservice/tokens/css";
@theme inline {
  --color-bg-canvas: var(--hk-color-bg-canvas);
  --font-sans: var(--hk-font-family-sans);
  --text-body: var(--hk-font-size-body);
  --text-body--line-height: var(--hk-line-height-body);
  --radius-md: var(--hk-radius-md);
  --spacing-4: var(--hk-space-4);
}
```

Map `--color-*`, `--font-*`, `--text-*`, `--text-*--line-height`, `--radius-*`, `--spacing-*`, `--shadow-*`, `--ease-*`. Leave durations as `var(--hk-duration-*)`. Do not invent a namespace.

Docs v1: `docs/tokens.md` plus one static HTML page on GitHub Pages that toggles `data-theme` and `data-density` on the shell frame. Add Storybook only when React components exist. Terrazzo has a styleguide guide; skip it until the page outgrows a table.

License: MIT for JSON, CSS, and config. Font stays OFL via the `pretendard` package. Do not paste the DTCG spec text in (W3C Community FSA); link it.

CI (GitHub Actions, Node current LTS): `tz check` on the resolver, `tz build`, `git diff --exit-code dist`, then a contrast script over the semantic pairs in the table. Fail under 4.5:1 for `fg.default`, `fg.muted`, and status text pairs, and under 3:1 for `border.default` and `border.focus` against canvas, in both themes. `fg.subtle` has its own 4.5:1 floor and must not be used as a body style in examples.

## Sources

- DTCG 2025.10 index, Format, Color, Resolver: https://www.designtokens.org/TR/2025.10/ and `/format/`, `/color/`, `/resolver/`
- Stable release note (28 Oct 2025): https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/
- Terrazzo docs (CLI, resolvers, CSS permutations, Tailwind plugin): https://terrazzo.app/docs/ https://terrazzo.app/docs/guides/resolvers/ https://terrazzo.app/docs/integrations/css/ https://terrazzo.app/docs/integrations/tailwind/
- Style Dictionary DTCG page and gap: https://styledictionary.com/info/dtcg/ https://github.com/style-dictionary/style-dictionary/issues/1590
- Primer token names: https://primer.style/foundations/primitives/token-names
- Polaris color tokens: https://github.com/Shopify/polaris-react-archive/blob/416f25c4315a159e75b25d233eb95d4e4bd2cfc7/polaris.shopify.com/content/design/colors/color-tokens.mdx
- Radix scale jobs and APCA floors: https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale
- shadcn theming: https://ui.shadcn.com/docs/theming
- Tailwind v4 theme variables: https://tailwindcss.com/docs/theme
- `light-dark()` and `color-scheme`: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme
- WCAG 2.2 contrast: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast https://webaim.org/articles/contrast/
- `word-break: keep-all`: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/word-break
- W3C i18n on Korean keep-all (25 Apr 2023): https://www.w3.org/2023/04/25-i18n-minutes.html
- Hangul layout requirements: https://www.w3.org/TR/klreq/ https://www.w3.org/TR/kore-lreq/
- Pretendard (stack, OFL, variable subset): https://github.com/orioncactus/pretendard/blob/main/packages/pretendard/docs/en/README.md
