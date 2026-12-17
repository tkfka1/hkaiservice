# Tabs

Tabs are a segmented control (a gray track with a white selected pill) that switches between panels of related content on one page, one panel at a time.

## Use when / Don't use when

Use when two to five views belong to the same object, for example a project's summary, documents and history.

Don't use when:

- Each entry is a different page. Use nav ([nav.md](nav.md)).
- The choice filters a list in place. Use `.hk-chip` with `aria-pressed` ([chat.md](chat.md)).
- The choice is a setting. Use `.hk-switch` or `.hk-select` ([form.md](form.md)).
- The panels must be compared side by side. Show them together as separate `.hk-panel`s ([card-list.md](card-list.md)).

## Markup

Source: `index.html` and `examples/components.html`. Only the selected panel lacks `hidden`. The tab list sits on the canvas, and the content of each tab follows the page rules: a form, list or table inside a tab still goes in a `.hk-panel`. Don't wrap the whole tab set in a panel, because panels never nest.

```html
<div data-hk-tabs>
  <div class="hk-tabs__list" role="tablist" aria-label="프로젝트 보기">
    <button class="hk-tabs__tab" type="button" role="tab" id="tab-summary" aria-controls="panel-summary" aria-selected="true">요약</button>
    <button class="hk-tabs__tab" type="button" role="tab" id="tab-docs" aria-controls="panel-docs" aria-selected="false">문서</button>
    <button class="hk-tabs__tab" type="button" role="tab" id="tab-history" aria-controls="panel-history" aria-selected="false">기록</button>
  </div>
  <section class="hk-tabs__panel" id="panel-summary" role="tabpanel" aria-labelledby="tab-summary" tabindex="0">
    <section class="hk-panel" aria-labelledby="findings-title">
      <div class="hk-panel__header"><h2 class="hk-panel__title" id="findings-title">주요 발견</h2></div>
      <ul class="hk-list">…</ul>
    </section>
  </section>
  <section class="hk-tabs__panel" id="panel-docs" role="tabpanel" aria-labelledby="tab-docs" tabindex="0" hidden>
    <section class="hk-panel" aria-labelledby="docs-title">
      <div class="hk-panel__header"><h2 class="hk-panel__title" id="docs-title">문서</h2></div>
      <ul class="hk-list">…</ul>
    </section>
  </section>
  <section class="hk-tabs__panel" id="panel-history" role="tabpanel" aria-labelledby="tab-history" tabindex="0" hidden>
    <div class="hk-empty hk-panel">…</div>
  </section>
</div>
```

Add `data-hk-url="tab"` to `[data-hk-tabs]` to keep the selected tab in the address (`?tab=tab-docs`, the tab's `id`). A shared link or a reload opens the same tab. The first tab is the default and leaves the address clean. It replaces the history entry, so Back still leaves the page. Every tab needs an `id`.

For tabs added after page load:

```js
HK.initTabs(container); // container holds a [data-hk-tabs] element
```

## Variants and states

- `.hk-tabs__list` is the track: inline-flex, gray fill (`--hk-color-bg-control`), 12px radius, 4px padding, 2px between tabs. There is no underline and no border.
- Each tab is 36px tall with 16px side padding, an 8px radius and label type (15px, weight 600) in muted text. Hover changes the text to the default color.
- Selected tab: `aria-selected="true"`. It becomes a white pill (`--hk-color-bg-surface`) with default text color, bold (700) text and a 1px soft shadow.
- On start, `hk.js` selects the tab with `aria-selected="true"`, or the first tab. It sets `hidden` on every other panel.
- `.hk-tabs__list` scrolls horizontally without a scrollbar when tabs do not fit. Tabs never wrap.
- `.hk-tabs__panel` adds 16px of space above its content, with no background of its own.
- `HK.initTabs(root)` skips lists that are already set up, so calling it twice is safe.

## Accessibility

- `hk.js` follows the WAI-ARIA tabs pattern with automatic activation. Moving focus with an arrow key also selects the tab.
- Keys: ArrowRight and ArrowLeft move and wrap around. Home and End jump to the first and last tab. In right-to-left text the arrows swap.
- Roving tabindex: `hk.js` gives the selected tab `tabindex="0"` and the others `-1`. Tab then moves focus into the visible panel, which carries `tabindex="0"` in the markup.
- `aria-controls` on each tab is required. `hk.js` finds the panel by that id and toggles `hidden`. Give the panel `aria-labelledby` pointing at its tab.
- Name the tablist with `aria-label`.
- A click on a tab selects it. Tabs are `<button type="button">`.
- Tab height is 36px (`--hk-size-control-sm`), 44px on `(pointer: coarse)`. Keep labels short, one word where possible.
- Focus uses the base 2px ring with a 2px offset. The 4px padding of the track leaves room for it, so the scroll area does not clip it.

## Incorrect / Correct

Tab without `aria-controls`, so its panel is never shown or hidden:

```html
<button class="hk-tabs__tab" type="button" role="tab" id="t2">문서</button>
```

```html
<button class="hk-tabs__tab" type="button" role="tab" id="t2" aria-controls="p2" aria-selected="false">문서</button>
```

Tabs restyled as an underline strip:

```html
<div class="hk-tabs__list" role="tablist" style="background: none; border-bottom: 1px solid #ccc">…</div>
```

```html
<div class="hk-tabs__list" role="tablist" aria-label="프로젝트 보기">…</div>
```

Tabs used for page navigation:

```html
<div class="hk-tabs__list" role="tablist"><button class="hk-tabs__tab" role="tab">프로젝트</button><button class="hk-tabs__tab" role="tab">설정</button></div>
```

```html
<ul class="hk-nav"><li><a class="hk-nav__item" href="/projects" aria-current="page"><span class="hk-nav__text">프로젝트</span></a></li></ul>
```

Tabs inserted with `innerHTML` and never initialized:

```js
container.innerHTML = tabsMarkup;
```

```js
container.innerHTML = tabsMarkup;
HK.initTabs(container);
```
