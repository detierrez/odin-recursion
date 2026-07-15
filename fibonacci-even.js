const { log } = require("./log");

function sumEvenFibUpTo(n, secondLastFib = 0, lastFib = 1, sum = 0) {
  const nextFib = secondLastFib + lastFib;
  if (nextFib > n) return sum;
  if (nextFib % 2 === 0) sum += nextFib;
  return sumEvenFibUpTo(n, lastFib, nextFib, sum);
}


log(sumEvenFibUpTo(4_000_000));
log(2+8+34)