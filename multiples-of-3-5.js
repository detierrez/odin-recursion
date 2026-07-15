const { log } = require("./log.js");

function sumMultsOf3Or5(n) {
  return sumMults(3, n - 1) + sumMults(5, n - 1) - sumMults(15, n - 1);
}

function sumMults(r, n) {
  const k = Math.floor(n / r);
  return (r * k * (k + 1)) / 2;
}

log(sumMultsOf3Or5(1000))