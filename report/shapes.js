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