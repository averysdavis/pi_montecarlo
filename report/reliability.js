/* Part 1.3: one estimate per sample size. Not used by site */

// mulberry32, seeded like set.seed(42) in R so runs are repeatable
function makeRandom(seed) {
  return function () {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = makeRandom(42);

function uniform(a, b) {
  return a + (b - a) * random();
}

function estimatePi(N) {
  let K = 0;
  for (let i = 0; i < N; i++) {
    const x = uniform(-1, 1);
    const y = uniform(-1, 1);
    if (x * x + y * y <= 1) K++;
  }
  return 4 * K / N;
}

const sizes = [10, 50, 100, 500, 1000, 5000, 10000, 100000];
const table = sizes.map(N => {
  const estimate = estimatePi(N);
  const absError = Math.abs(estimate - Math.PI);
  return {
    N,
    estimate,
    absoluteError: +absError.toFixed(5),
    percentError: +(absError / Math.PI * 100).toFixed(2),
  };
});
console.table(table);
