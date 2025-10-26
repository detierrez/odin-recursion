function fibs(n) {
  const fibsArray = [0];
  if (n > 1) fibsArray.push(1);

  for (let i = 2; i < n; i++) {
    fibsArray.push(fibsArray[i - 1] + fibsArray[i - 2]);
  }

  return fibsArray;
}

function fibsRec(n) {
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const prevFibs = fibsRec(n - 1);
  const last = prevFibs[prevFibs.length - 1];
  const secondLast = prevFibs[prevFibs.length - 2];

  return [...prevFibs, secondLast + last];
}

[1, 2, 3, 4, 5, 6, 7, 8].forEach((n) => console.log(n, fibsRec(n)));
