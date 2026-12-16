/* Part 1.4: 200 runs per sample size. Not used by site */

// Needs estimatePi from reliability.js, so run that first:
//   cat reliability.js sampling-distribution.js | node
const mean = arr => arr.reduce((sum, v) => sum + v, 0) / arr.length;
const sd = arr => {
  const m = mean(arr);
  return Math.sqrt(arr.reduce((sum, v) => sum + (v - m) ** 2, 0) / (arr.length - 1));
};

const repeats = 200;
const allEstimates = {};

for (const N of [100, 1000, 10000]) {
  const estimates = [];
  for (let r = 0; r < repeats; r++) estimates.push(estimatePi(N));
  allEstimates[N] = estimates;
  console.log(`N = ${N}: mean = ${mean(estimates).toFixed(4)}, SD = ${sd(estimates).toFixed(4)}`);

  // Text histogram, 0.04-wide bins
  for (let lo = 2.70; lo < 3.62; lo += 0.04) {
    const count = estimates.filter(e => e >= lo && e < lo + 0.04).length;
    if (count > 0) console.log(lo.toFixed(2), "#".repeat(count));
  }
}
