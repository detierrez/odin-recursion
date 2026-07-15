function largestPalindromeProduct(n) {
  let lowerBound = 10 ** (n - 1);
  let upperBound = lowerBound * 10 - 1;

  console.log(lowerBound, upperBound);

  for (let x = upperBound; x >= lowerBound; x--) {
    let palindrome = x * 10 ** n + mirrorNumber(x);
    console.log(x, palindrome)
    for (let i = upperBound; i * i >= palindrome; i--) {
          console.log(i)
      if (palindrome % i === 0) return palindrome;
    }
  }
}

function mirrorNumber(n) {
  return Number(String(n).split("").reverse().join(""));
}

console.log(largestPalindromeProduct(3));
