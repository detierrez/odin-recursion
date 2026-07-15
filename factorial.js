function factorial(n) {
  let num = n;
  if (n === 0) return 1;
  for (let i = 0; i < n; i++) {
    num = n * factorial(n - 1);
    const string = `${" ".repeat(3-n)} n=${n} i=${i} num=${num}`;
    console.log(string);
  }
  return num;
}

factorial(3);
