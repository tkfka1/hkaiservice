# Theming

hkaiservice has four independent switches on `<html>`: two for color and two for size.

| Attribute | Values | Default | Changes |
| --- | --- | --- | --- |
| `data-accent` | `classic`, `sage`, `magenta`, `peri`, `mocha`, `graphite` | `classic` | The primary color: primary buttons, user chat bubble, links, focus ring, selected chips and icons |
| `data-theme` | `light`, `dark` (omit for system) | follows the OS | Every surface, text and status color |
| `data-density` | `compact` (omit for comfortable) | comfortable | Type size, spacing, radii, control heights and pane widths. See [Density](#density) |
| `--hk-text-scale` | `0.9`, `1`, `1.1` (set by `HK.textSize`) | `1` | Every font-size token. See [Text size](#text-size) |

Any accent works with either mode. Grays, status colors (success, warning, danger) and layout never change with the color switches, so a screen built with one theme is correct in all of them.

The full color table is in `docs/tokens.md` (generated).

## Choose a product theme

Set it once in the HTML. This is the product default.

```html
<html lang="ko" data-accent="sage">
```

## Let users switch

`hk.js` saves the user's choice in `localStorage` (`hk:accent`, `hk:theme`) and applies it before the page paints. A saved choice wins over the HTML default.

```js
HK.accent.set("mocha");   // save and apply
HK.accent.set(null);       // back to the product default from the HTML
HK.accent.get();           // "mocha"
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
  <label class="hk-swatch" style="--_swatch: var(--hk-swatch-classic)"><input type="radio" name="accent" value="classic" data-hk-accent checked><span>클래식 블루</span></label>
  <label class="hk-swatch" style="--_swatch: var(--hk-swatch-sage)"><input type="radio" name="accent" value="sage" data-hk-accent><span>세이지</span></label>
  <!-- magenta, peri, mocha, graphite -->
</fieldset>
```

Working example: `examples/settings.html` (화면 panel).

## Text size

`HK.textSize` scales all text for one user. It sets `--hk-text-scale` on `<html>`, and every `--hk-font-size-*` token multiplies by it. Spacing, radii and control heights do not change.

| Value | Scale | Label in the picker |
| --- | --- | --- |
| `sm` | 0.9 | 작게 |
| `md` | 1 (default) | 보통 |
| `lg` | 1.1 | 크게 |

```js
HK.textSize.set("lg");   // save and apply
HK.textSize.set(null);   // back to md (any other value also gives md)
HK.textSize.get();       // "lg"
```

The choice is saved in `localStorage` (`hk:text-size`) and applied when `hk.js` loads. It is per device. Other open tabs follow through the `storage` event. Pickers need no extra JS:

```html
<fieldset class="hk-segmented">
  <legend>글자 크기</legend>
  <label><input type="radio" name="text-size" value="sm" data-hk-text-size>작게</label>
  <label><input type="radio" name="text-size" value="md" data-hk-text-size checked>보통</label>
  <label><input type="radio" name="text-size" value="lg" data-hk-text-size>크게</label>
</fieldset>
```

Do not set font sizes in px in your CSS. Use `--hk-font-size-*` or the `--hk-text-*` tokens so the scale reaches them.

## Density

Comfortable density suits consumer services and forms. Compact density suits tools that keep many live objects on screen (agent dashboards, job queues, admin lists). Pick one for the whole product in the HTML:

```html
<html lang="ko" data-density="compact">
```

Compact keeps every token name and changes the sizes only. Colors and the meaning of radii stay the same.

| Token | Comfortable | Compact |
| --- | --- | --- |
| body text (`--hk-font-size-md`) | 17px | 14px |
| UI text (`--hk-font-size-sm`) | 15px | 13px |
| caption (`--hk-font-size-xs`) | 13px | 11.5px |
| page title (`--hk-font-size-xl`) | 26px | 18px |
| controls (`--hk-size-control-sm`, `-md`, `-lg`) | 36, 44, 52px | 28, 36, 44px |
| space 4 | 16px | 12px |
| radius sm, md, lg, xl | 8, 12, 20, 24px | 6, 9, 14, 18px |
| sidebar, chat, header | 256, 384, 64px | 196, 336, 52px |
| list width (`--hk-shell-list-width`) | 480px | 420px |

Touch screens (`pointer: coarse`) keep 40px or larger controls in compact: `--hk-size-control-sm` is 40px, `--hk-size-control-md` is 44px, and body text stays at 15px.

```js
HK.density.set("compact");       // "compact" | "comfortable"
HK.density.set(null);            // back to the product default from the HTML
HK.density.get();                // "compact"
```

```html
<fieldset class="hk-segmented">
  <legend>화면 밀도</legend>
  <label><input type="radio" name="density" value="comfortable" data-hk-density checked>넉넉하게</label>
  <label><input type="radio" name="density" value="compact" data-hk-density>촘촘하게</label>
</fieldset>
```

A user's choice is saved (`hk:density`) only when it differs from the HTML default. A saved choice wins over the HTML value, as with the accent. Tabs stay in sync through the `storage` event.

Set `data-density` on `<html>` only, never on a section or a component. Composite tokens such as `--hk-text-body` and `--hk-text-ui` are built from the size tokens, and the browser resolves them where they are declared (`:root`). Override the sizes on a descendant and the composite tokens still carry the root values, so part of the text would change and part would not.

Working example: `examples/workbench.html` (compact) and the 화면 panel in `examples/settings.html`. Layout rules: [patterns/workbench.md](patterns/workbench.md).

## Base palette

All colors come from 30 base colors (`tokens/palette.tokens.json`): 14 neutrals shared by light and dark, red / green / amber status colors (base and light), and five accent families (base and light) inspired by Pantone colors of the year: Classic Blue, Sage, Viva Magenta, Very Peri, Mocha Mousse. The values are approximations tuned for contrast, not official Pantone values. Tints (subtle backgrounds), hover and pressed colors are mixed from these at build time, so the palette stays small. The table is in `docs/tokens.md`.

Theme names before 0.5 still work and map to the nearest theme: `blue` → `classic`, `teal` and `green` → `sage`, `orange` → `mocha`, `pink` → `magenta`.

## Rules

- One accent per product. Do not mix accents on one page or per section.
- One density per product. Set it on `<html>` and let the user's picker change it for the whole product.
- Never hardcode a theme color; use `var(--hk-color-accent-*)`. `--hk-swatch-*` is only for pickers.
- Danger buttons use `--hk-color-fg-on-danger` (always white), not `on-accent`: in graphite dark the accent text is dark.
- New themes go in `tokens/accents.tokens.json` (hkaiservice repo only). Each theme defines the same roles for light and dark: `bg`, `bg-hover`, `bg-active`, `fg`, `subtle`, `subtle-fg`, `focus`, `on`. `npm run check:contrast` checks every theme in both modes (WCAG AA).
