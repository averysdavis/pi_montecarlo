# Estimating pi with monte carlo method

## Shared look with averysdavis.com

`site-sync.js` reads the live averysdavis.com homepage when the page loads and
reuses its header and stylesheet, so navbar, color and font changes deployed
there appear here without editing this repo. Local previews also use the live
site, so undeployed changes to it won't show.

- `style.css`: styles for this page only
- `site-fallback.css` and the header in `index.html`: a backup for when the
  main site can't be reached

The sync looks for `.site-header`, `.nav-links`, `.theme-toggle-placeholder`
(or `.theme-toggle`) and `.hamburger-button`. If the main site renames those,
update `syncHeader()`; until then the backup header is shown and the browser
console has a warning.

## Math

Math is typeset with [MathJax](https://www.mathjax.org/) 4, loaded from the
jsDelivr CDN at a pinned version.

Write TeX directly in the HTML:

- inline: `\( ... \)` or `$ ... $` (a literal dollar sign is `\$`)
- display: `\[ ... \]` or `$$ ... $$`

For math inserted by a script after the page loads, set the element's text to
the TeX source and call `typesetMath(element)`.

Settings and shared macros live in `mathjax-config.js`. A new page needs these
two tags in its `<head>`, in this order:

```html
<script src="./mathjax-config.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/mathjax@4.1.3/tex-chtml.js"></script>
```

To upgrade MathJax, change the version number in that script URL and check
the page.
