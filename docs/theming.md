# Theming

hkaiservice has two independent switches on `<html>`:

| Attribute | Values | Default | Changes |
| --- | --- | --- | --- |
| `data-accent` | `blue`, `teal`, `green`, `orange`, `pink`, `graphite` | `blue` | The primary color: primary buttons, user chat bubble, links, focus ring, selected chips and icons |
| `data-theme` | `light`, `dark` (omit for system) | follows the OS | Every surface, text and status color |

Any accent works with either mode. Grays, status colors (success, warning, danger), type and layout never change, so a screen built with one theme is correct in all of them.

The full color table is in `docs/tokens.md` (generated).

## Choose a product theme

Set it once in the HTML. This is the product default.

```html
<html lang="ko" data-accent="green">
```

## Let users switch

`hk.js` saves the user's choice in `localStorage` (`hk:accent`, `hk:theme`) and applies it before the page paints. A saved choice wins over the HTML default.

```js
HK.accent.set("orange");   // save and apply
HK.accent.set(null);       // back to the product default from the HTML
HK.accent.get();           // "orange"
HK.theme.set("dark");      // "light" | "dark" | null (system)
```

Or drop in the pickers. They need no extra JS; `hk.js` wires and syncs them.

```html
<fieldset class="hk-segmented">
  <legend>모드</legend>
  <label><input type="radio" name="mode" value="system" data-hk-mode checked>시스템</label>
  <label><input type="radio" name="mode" value="light" data-hk-mode>라이트</label>
  <label><input type="radio" name="mode" value="dark" data-hk-mode>다크</label>
</fieldset>

<fieldset class="hk-swatches">
  <legend>테마 색</legend>
  <label class="hk-swatch" style="--_swatch: var(--hk-swatch-blue)"><input type="radio" name="accent" value="blue" data-hk-accent checked><span>블루</span></label>
  <label class="hk-swatch" style="--_swatch: var(--hk-swatch-green)"><input type="radio" name="accent" value="green" data-hk-accent><span>그린</span></label>
  <!-- teal, orange, pink, graphite -->
</fieldset>
```

Working example: `examples/settings.html` (화면 panel).

## Rules

- One accent per product. Do not mix accents on one page or per section.
- Never hardcode a theme color; use `var(--hk-color-accent-*)`. `--hk-swatch-*` is only for pickers.
- Danger buttons use `--hk-color-fg-on-danger` (always white), not `on-accent`: in graphite dark the accent text is dark.
- New themes go in `tokens/accents.tokens.json` (hkaiservice repo only). Each theme defines the same roles for light and dark: `bg`, `bg-hover`, `bg-active`, `fg`, `subtle`, `subtle-fg`, `focus`, `on`. `npm run check:contrast` checks every theme in both modes (WCAG AA).
