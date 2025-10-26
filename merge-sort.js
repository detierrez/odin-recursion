const log = console.log.bind(console);

function mergeSort(array) {
  if (array.length <= 1) return array;

  const middle = array.length / 2;
  const half1 = mergeSort(array.slice(0, middle));
  const half2 = mergeSort(array.slice(middle));

  return merge(half1, half2);
}

function merge(half1, half2) {
  const merged = [];
  while (half1.length && half2.length) {
    if (half1[0] <= half2[0]) {
      merged.push(half1.shift());
    } else {
      merged.push(half2.shift());
    }
  }
  if (half1.length) return [...merged, ...half1];
  if (half2.length) return [...merged, ...half2];
}

const cases = [
  [],
  [73],
  [1, 2, 3, 4, 5],
  [3, 2, 1, 13, 8, 5, 0, 1],
  [105, 79, 100, 110],
];

cases.forEach((_case) => log(mergeSort(_case)));
