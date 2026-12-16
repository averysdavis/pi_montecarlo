// General Monte Carlo area estimator: estimate = A_B * K / N
function estimateArea(isInside, xmin, xmax, ymin, ymax, N) {
  let K = 0;
  for (let i = 0; i < N; i++) {
    const x = uniform(xmin, xmax);
    const y = uniform(ymin, ymax);
    if (isInside(x, y)) K++;
  }
  const boxArea = (xmax - xmin) * (ymax - ymin);
  const estimate = boxArea * K / N;
  console.log(`K = ${K} of ${N}, estimate = ${estimate}`);
  return estimate;
}

// Polar helpers: distance from the origin and angle of the point (x, y)
const r = (x, y) => Math.sqrt(x * x + y * y);
const theta = (x, y) => Math.atan2(y, x);

const N = 100000;

// Shape A: x^2 <= y <= x, inside the box [0, 1] x [0, 1]
const areaA = estimateArea((x, y) => x * x <= y && y <= x, 0, 1, 0, 1, N);

// Shape B: cardioid r <= 1 + cos(theta), inside the box [-0.25, 2] x [-1.3, 1.3]
const areaB = estimateArea((x, y) => r(x, y) <= 1 + Math.cos(theta(x, y)), -0.25, 2, -1.3, 1.3, N);

// Shape C: rose r <= cos(3 theta) where cos(3 theta) >= 0, inside the box [-1, 1] x [-1, 1]
const areaC = estimateArea((x, y) => {
  const c = Math.cos(3 * theta(x, y));
  return c >= 0 && r(x, y) <= c;
}, -1, 1, -1, 1, N);

// Shape D: 0 <= y <= e^(-x^2), inside the box [-2, 2] x [0, 1]
const areaD = estimateArea((x, y) => y <= Math.exp(-x * x), -2, 2, 0, 1, N);