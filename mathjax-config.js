(function () {
  // MathJax configuration. Must load before MathJax's own script tag (see
  // index.html), which reads window.MathJax once at startup.
  //
  // Writing math in the HTML:
  //   inline   \( ... \)  or  $ ... $      (a literal dollar sign is \$)
  //   display  \[ ... \]  or  $$ ... $$
  // Add class="tex2jax_ignore" to an element to keep MathJax out of it.
  let markReady;
  const mathReady = new Promise((resolve) => {
    markReady = resolve;
  });

  window.MathJax = {
    startup: {
      ready() {
        MathJax.startup.defaultReady();
        MathJax.startup.promise.then(markReady);
      },
    },
    tex: {
      // $...$ matches the convention used for posts on averysdavis.com.
      inlineMath: { '[+]': [['$', '$']] },
      // Shared macros go here, e.g. R: '\\mathbb{R}' for \R.
      macros: {},
    },
    output: {
      // Size of math relative to the surrounding text (1 = same size).
      scale: 1.2,
      // Wide display equations scroll sideways instead of overflowing the page.
      displayOverflow: 'scroll',
    },
  };

  // For math added to the page after load (e.g. from sim.js): put the TeX in
  // the element, then call typesetMath(element). Safe to call at any time, even
  // before MathJax has loaded.
  window.typesetMath = function (...elements) {
    return mathReady.then(() => {
      MathJax.typesetClear(elements);
      return MathJax.typesetPromise(elements);
    });
  };
})();
