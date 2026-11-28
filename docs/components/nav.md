# Nav

The nav is the list of links in the sidebar. It moves the user between pages and marks the current one.

## Use when / Don't use when

Use when the link goes to another page or section of the product and belongs in the sidebar.

Don't use when:

- The links switch views inside one page. Use tabs ([tabs.md](tabs.md)).
- The entries are actions on one object. Use a menu ([overlays.md](overlays.md)).
- The links sit in page content. Use a list ([card-list.md](card-list.md)).
- You want a top navbar. The shell has none. See `docs/shell.md`.

## Markup

Source: `index.html` and `examples/components.html`. Nav lives inside `.hk-sidebar` in `.hk-shell`. The sidebar sits flush on the gray canvas: no border, no panel.

```html
<nav class="hk-sidebar__body" aria-label="주 메뉴">
  <ul class="hk-nav">
    <li><a class="hk-nav__item" href="#"><svg class="hk-icon" aria-hidden="true"><use href="#i-home"/></svg><span class="hk-nav__text">홈</span></a></li>
    <li><a class="hk-nav__item" href="#" aria-current="page"><svg class="hk-icon" aria-hidden="true"><use href="#i-folder"/></svg><span class="hk-nav__text">프로젝트</span><span class="hk-nav__count">12</span></a></li>
  </ul>
  <ul class="hk-nav" aria-labelledby="nav-recent">
    <li class="hk-nav__label" id="nav-recent">최근 대화</li>
    <li><a class="hk-nav__item" href="#"><span class="hk-nav__text">3분기 매출 요약</span></a></li>
    <li><a class="hk-nav__item" href="#"><span class="hk-nav__text">계약서 위험 조항 검토</span></a></li>
  </ul>
</nav>
<div class="hk-sidebar__footer">
  <button class="hk-nav__item" type="button" data-hk-action="theme-toggle" aria-pressed="false">
    <svg class="hk-icon" aria-hidden="true"><use href="#i-moon"/></svg><span class="hk-nav__text">다크 모드</span>
  </button>
  <a class="hk-nav__item" href="#"><span class="hk-avatar hk-avatar--sm" aria-hidden="true">홍</span><span class="hk-nav__text">홍길동</span></a>
</div>
```

The hamburger that opens the drawer:

```html
<button class="hk-btn hk-btn--icon" type="button" data-hk-action="nav-toggle" aria-controls="hk-sidebar" aria-expanded="true"
        data-hk-label-open="메뉴 접기" data-hk-label-closed="메뉴 열기" aria-label="메뉴" data-hk-tooltip>
  <svg class="hk-icon" aria-hidden="true"><use href="#i-menu"/></svg>
</button>
```

## Variants and states

- `.hk-nav__item` is 44px tall with a 12px radius, 12px side padding, a 15px label at weight 500 and muted text. Hover adds a gray fill and the default text color. The sidebar is 256px wide.
- `aria-current="page"` on one `.hk-nav__item` gives a white (`--hk-color-bg-surface`) background, bold text in the default color and a blue icon. While the drawer is open (below 1200px, where the sidebar background is white) the selected item uses the gray muted fill instead of white.
- `.hk-nav__text` truncates with an ellipsis. `.hk-nav__count` is a gray pill with a muted number on the right.
- `.hk-nav__label` is a 13px muted group heading. Name its `<ul>` with `aria-labelledby`.
- `.hk-nav__item` also works on a `<button>`, as the theme toggle shows.
- Consecutive `.hk-nav` lists get 20px between them.

## Accessibility

- Wrap the lists in `<nav aria-label>`. Use real `<a href>` links. Mark exactly one item `aria-current="page"`.
- Icons are decorative: `aria-hidden="true"`, and the text stays visible.
- Items are 44px tall.
- Below 1200px `hk.js` turns the sidebar into a modal drawer: a white panel up to 288px wide (at most 85% of the viewport) with 24px rounded outer corners and the overlay shadow. It sets `role="dialog"` and `aria-modal="true"`, and takes the name from `data-hk-drawer-label` (default "메뉴"). It adds `inert` to the other shell children and locks page scroll.
- On open, focus moves to the `aria-current` item or the first focusable element. Tab and Shift+Tab stay inside the drawer.
- Escape, the scrim, or a click on a nav link closes the drawer. Escape and the scrim return focus to the invoker.
- `hk.js` keeps `aria-expanded` on `nav-toggle` buttons in sync and swaps `aria-label` from `data-hk-label-open` and `data-hk-label-closed`.
- At 1200px and wider the toggle collapses the sidebar. The state is saved in `localStorage` under `hk:sidebar`.
- `theme-toggle` buttons keep `aria-pressed` in sync with the dark theme.

## Incorrect / Correct

Current page marked with an invented class (there is no `--active`; the selected look comes from `aria-current`):

```html
<a class="hk-nav__item hk-nav__item--active" href="/projects">프로젝트</a>
```

```html
<a class="hk-nav__item" href="/projects" aria-current="page"><span class="hk-nav__text">프로젝트</span></a>
```

Clickable `div` instead of a link:

```html
<div class="hk-nav__item" onclick="go('/docs')">문서</div>
```

```html
<a class="hk-nav__item" href="/docs"><span class="hk-nav__text">문서</span></a>
```

Emoji instead of an SVG icon (shown as an HTML entity):

```html
<a class="hk-nav__item" href="/docs">&#128196; 문서</a>
```

```html
<a class="hk-nav__item" href="/docs"><svg class="hk-icon" aria-hidden="true"><use href="#i-file"/></svg><span class="hk-nav__text">문서</span></a>
```
