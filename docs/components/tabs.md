# Tabs

Tabs switch between panels of related content on one page, one panel at a time.

## Use when / Don't use when

Use when two to five views belong to the same object, for example a project's summary, documents and history.

Don't use when:

- Each entry is a different page. Use nav ([nav.md](nav.md)).
- The choice filters a list in place. Use `.hk-chip` with `aria-pressed` ([chat.md](chat.md)).
- The choice is a setting. Use `.hk-switch` or `.hk-select` ([form.md](form.md)).
- The panels must be compared side by side. Show them together with `.hk-section`.

## Markup

Source: `index.html` and `examples/components.html`. Only the selected panel lacks `hidden`.

```html
<div data-hk-tabs>
  <div class="hk-tabs__list" role="tablist" aria-label="프로젝트 보기">
    <button class="hk-tabs__tab" type="button" role="tab" id="tab-summary" aria-controls="panel-summary" aria-selected="true">요약</button>
    <button class="hk-tabs__tab" type="button" role="tab" id="tab-docs" aria-controls="panel-docs" aria-selected="false">문서</button>
    <button class="hk-tabs__tab" type="button" role="tab" id="tab-history" aria-controls="panel-history" aria-selected="false">기록</button>
  </div>
  <section class="hk-tabs__panel" id="panel-summary" role="tabpanel" aria-labelledby="tab-summary" tabindex="0">
    <p>요약 내용</p>
  </section>
  <section class="hk-tabs__panel" id="panel-docs" role="tabpanel" aria-labelledby="tab-docs" tabindex="0" hidden>
    <p>문서 목록</p>
  </section>
  <section class="hk-tabs__panel" id="panel-history" role="tabpanel" aria-labelledby="tab-history" tabindex="0" hidden>
    <p>기록</p>
  </section>
</div>
```

For tabs added after page load:

```js
HK.initTabs(container); // container holds a [data-hk-tabs] element
```

## Variants and states

- Selected tab: `aria-selected="true"`. It gets default text color and a 2px accent underline. Other tabs are muted.
- On start, `hk.js` selects the tab with `aria-selected="true"`, or the first tab. It sets `hidden` on every other panel.
- `.hk-tabs__list` scrolls horizontally without a scrollbar when tabs do not fit. Tabs never wrap.
- `.hk-tabs__panel` adds 16px of space above its content.
- `HK.initTabs(root)` skips lists that are already set up, so calling it twice is safe.

## Accessibility

- `hk.js` follows the WAI-ARIA tabs pattern with automatic activation. Moving focus with an arrow key also selects the tab.
- Keys: ArrowRight and ArrowLeft move and wrap around. Home and End jump to the first and last tab. In right-to-left text the arrows swap.
- Roving tabindex: `hk.js` gives the selected tab `tabindex="0"` and the others `-1`. Tab then moves focus into the visible panel, which carries `tabindex="0"` in the markup.
- `aria-controls` on each tab is required. `hk.js` finds the panel by that id and toggles `hidden`. Give the panel `aria-labelledby` pointing at its tab.
- Name the tablist with `aria-label`.
- A click on a tab selects it. Tabs are `<button type="button">`.
- Tab height is 40px (`--hk-size-control-md`), 44px on `(pointer: coarse)`. Keep labels short, one word where possible.
- Focus uses the base ring, drawn inside the tab so the scroll area does not clip it.

## Incorrect / Correct

Tab without `aria-controls`, so its panel is never shown or hidden:

```html
<button class="hk-tabs__tab" type="button" role="tab" id="t2">문서</button>
```

```html
<button class="hk-tabs__tab" type="button" role="tab" id="t2" aria-controls="p2" aria-selected="false">문서</button>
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
