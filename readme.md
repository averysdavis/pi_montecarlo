# Estimating pi with monte carlo method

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
