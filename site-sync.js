'use strict';

/* Keeps this page matching averysdavis.com. On load it reads the live
   homepage and reuses its header and stylesheet, so a change deployed there
   shows up here with no edit to this repo. If anything fails, the header in
   index.html and the styles in site-fallback.css stay in place. */

const SITE = 'https://averysdavis.com/';

async function fetchSite() {
  const response = await fetch(SITE, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`${SITE} returned ${response.status}`);
  return new DOMParser().parseFromString(await response.text(), 'text/html');
}

function loadStylesheet(href, after) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL(href, SITE).href;
    link.onload = () => resolve(link);
    link.onerror = () => {
      link.remove();
      reject(new Error(`Could not load ${link.href}`));
    };
    after.after(link);
  });
}

async function syncStyles(site) {
  // The site's font variables are defined on classes of its <html>.
  document.documentElement.classList.add(...site.documentElement.classList);

  let previous = document.getElementById('site-fallback');
  const loading = [];
  for (const { attributes } of site.querySelectorAll('link[rel="stylesheet"]')) {
    loading.push(loadStylesheet(attributes.href.value, previous));
    previous = previous.nextElementSibling;
  }
  await Promise.all(loading);
  recolor(); // from sim.js: the canvas doesn't pick up new CSS colors itself
}

function syncHeader(site) {
  const source = site.querySelector('.site-header');
  const themeSlot = source?.querySelector('.theme-toggle-placeholder, .theme-toggle');
  const menuSlot = source?.querySelector('.hamburger-button');
  const links = source?.querySelectorAll('.nav-links a') ?? [];
  if (!themeSlot || !menuSlot || links.length === 0) {
    throw new Error('The main site header has changed shape; update syncHeader()');
  }

  for (const a of source.querySelectorAll('a[href]')) {
    a.href = new URL(a.getAttribute('href'), SITE).href;
  }

  // The mobile menu keeps its first item (home) and takes the rest from the nav.
  const list = document.querySelector('#mobile-menu ul');
  const items = Array.from(links, (link) => {
    const item = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.textContent;
    item.append(a);
    return item;
  });
  list.replaceChildren(list.firstElementChild, ...items);

  // The site's buttons are driven by its own React code, which isn't running
  // here, so this page's working buttons take their places.
  themeSlot.replaceWith(document.getElementById('theme-toggle'));
  menuSlot.replaceWith(document.getElementById('menu-toggle'));
  document.querySelector('.site-header').replaceWith(source);
}

fetchSite()
  .then(async (site) => {
    await syncStyles(site);
    syncHeader(site);
  })
  .catch((error) => console.warn('Using the built-in header and styles.', error));
