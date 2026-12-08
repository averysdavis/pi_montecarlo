'use strict';

/* ---------- Theme toggle and mobile menu ---------- */

const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const menuBtn = document.getElementById('menu-toggle');
const menu = document.getElementById('mobile-menu');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  themeBtn.setAttribute('aria-label', label);
  themeBtn.title = label;
}

themeBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  // Same storage key as averysdavis.com, so the choice carries across.
  try {
    window.localStorage.setItem('theme', next);
  } catch (e) {
    // Storage can be unavailable (private mode); the toggle still works.
  }
  recolor();
});

function setMenuOpen(open) {
  menu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuBtn.addEventListener('click', () => setMenuOpen(menu.hidden));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenuOpen(false);
    menuBtn.focus();
  }
});

/* ---------- Simulation ---------- */

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const SIZE = canvas.width;
const DOT = 2;

const toggleBtn = document.getElementById('toggle');
const resetBtn = document.getElementById('reset');
const speedInput = document.getElementById('speed');
const speedValue = document.getElementById('speed-value');
const totalEl = document.getElementById('total');
const insideEl = document.getElementById('inside');
const estimateEl = document.getElementById('estimate');
const errorEl = document.getElementById('error');

// Points are drawn onto two offscreen layers, one per colour. Keeping them
// apart lets a theme switch recolour every existing point in one fill
// instead of having to remember millions of coordinates.
function makeLayer() {
  const layer = document.createElement('canvas');
  layer.width = SIZE;
  layer.height = SIZE;
  return layer.getContext('2d');
}

const layers = { inside: makeLayer(), outside: makeLayer() };

let total = 0;
let inside = 0;
let running = false;
let frameId = null;
let colors = readColors();

function readColors() {
  const style = getComputedStyle(root);
  const get = (name) => style.getPropertyValue(name).trim();
  return {
    inside: get('--sim-inside'),
    outside: get('--sim-outside'),
    outline: get('--sim-outline'),
  };
}

function render() {
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.drawImage(layers.outside.canvas, 0, 0);
  ctx.drawImage(layers.inside.canvas, 0, 0);

  ctx.strokeStyle = colors.outline;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 1, 0, Math.PI * 2);
  ctx.stroke();
}

function recolor() {
  colors = readColors();
  for (const name of ['inside', 'outside']) {
    const layer = layers[name];
    // 'source-in' paints only where the layer already has pixels.
    layer.globalCompositeOperation = 'source-in';
    layer.fillStyle = colors[name];
    layer.fillRect(0, 0, SIZE, SIZE);
    layer.globalCompositeOperation = 'source-over';
  }
  render();
}

function addPoints(count) {
  layers.inside.fillStyle = colors.inside;
  layers.outside.fillStyle = colors.outside;

  for (let i = 0; i < count; i++) {
    // Sample uniformly from the square [-1, 1] x [-1, 1].
    const x = Math.random() * 2 - 1;
    const y = Math.random() * 2 - 1;
    const hit = x * x + y * y <= 1;

    total++;
    if (hit) inside++;

    (hit ? layers.inside : layers.outside).fillRect(
      ((x + 1) / 2) * SIZE - DOT / 2,
      ((y + 1) / 2) * SIZE - DOT / 2,
      DOT,
      DOT,
    );
  }
}

function updateStats() {
  totalEl.textContent = total.toLocaleString();
  insideEl.textContent = inside.toLocaleString();

  if (total === 0) {
    estimateEl.textContent = '–';
    errorEl.textContent = '–';
    return;
  }

  const estimate = (4 * inside) / total;
  const error = Math.abs(estimate - Math.PI);
  estimateEl.textContent = estimate.toFixed(6);
  errorEl.textContent = `${error.toFixed(6)} (${((error / Math.PI) * 100).toFixed(3)}%)`;
}

function tick() {
  addPoints(Number(speedInput.value));
  render();
  updateStats();
  frameId = requestAnimationFrame(tick);
}

function setRunning(next) {
  running = next;
  toggleBtn.textContent = running ? 'Pause' : total > 0 ? 'Resume' : 'Start';
  if (running) {
    frameId = requestAnimationFrame(tick);
  } else if (frameId !== null) {
    cancelAnimationFrame(frameId);
    frameId = null;
  }
}

function reset() {
  setRunning(false);
  total = 0;
  inside = 0;
  layers.inside.clearRect(0, 0, SIZE, SIZE);
  layers.outside.clearRect(0, 0, SIZE, SIZE);
  render();
  updateStats();
  toggleBtn.textContent = 'Start';
}

toggleBtn.addEventListener('click', () => setRunning(!running));
resetBtn.addEventListener('click', reset);
speedInput.addEventListener('input', () => {
  speedValue.textContent = speedInput.value;
});

applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
reset();
