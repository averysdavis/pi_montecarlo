'use strict';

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

let total = 0;
let inside = 0;
let running = false;
let frameId = null;
let colors = readColors();

function readColors() {
  const style = getComputedStyle(document.documentElement);
  const get = (name) => style.getPropertyValue(name).trim();
  return {
    board: get('--board'),
    inside: get('--inside'),
    outside: get('--outside'),
    outline: get('--outline'),
  };
}

function drawOutline() {
  ctx.strokeStyle = colors.outline;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 1, 0, Math.PI * 2);
  ctx.stroke();
}

function clearBoard() {
  colors = readColors();
  ctx.fillStyle = colors.board;
  ctx.fillRect(0, 0, SIZE, SIZE);
  drawOutline();
}

function addPoints(count) {
  for (let i = 0; i < count; i++) {
    // Sample uniformly from the square [-1, 1] x [-1, 1].
    const x = Math.random() * 2 - 1;
    const y = Math.random() * 2 - 1;
    const hit = x * x + y * y <= 1;

    total++;
    if (hit) inside++;

    ctx.fillStyle = hit ? colors.inside : colors.outside;
    ctx.fillRect(
      ((x + 1) / 2) * SIZE - DOT / 2,
      ((y + 1) / 2) * SIZE - DOT / 2,
      DOT,
      DOT,
    );
  }
  // Points pile up over the circle, so redraw it on top.
  drawOutline();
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
  clearBoard();
  updateStats();
  toggleBtn.textContent = 'Start';
}

toggleBtn.addEventListener('click', () => setRunning(!running));
resetBtn.addEventListener('click', reset);
speedInput.addEventListener('input', () => {
  speedValue.textContent = speedInput.value;
});

reset();
