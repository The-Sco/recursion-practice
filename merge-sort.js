const mergeSort = function (arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);

  const leftArr = mergeSort(arr.slice(0, mid));
  const rightArr = mergeSort(arr.slice(mid));

  return merge(leftArr, rightArr);
};

const merge = function (left, right) {
  let result = [];
  while (left.length > 0 && right.length > 0) {
    const leftEl = left[0];
    const rightEl = right[0];
    if (leftEl < rightEl) {
      result.push(left.shift());
    } else {
      result.push(right.shift());
    }
  }
  return [...result, ...left, ...right];
};

const array = [
  83, 93, 98, 97, 78, 17, 62, 74, 83, 97, 40, 75, 86, 45, 15, 81, 8, 56, 22, 46,
  53, 65, 75, 22, 72, 48, 12, 76, 25, 1, 71, 67, 58, 86, 79, 59, 95, 11, 27, 85,
  36, 46, 20, 11, 95, 77, 10, 11, 67, 23, 15, 9, 19, 85, 96, 99, 89, 18, 15, 48,
  4, 64, 61, 6, 9, 45, 60, 31, 90, 61, 94, 82, 74, 93, 52, 28, 64, 46, 34, 23,
  98, 22, 11, 57, 84, 1, 34, 16, 6, 32, 66, 10, 16, 92, 20, 18, 92, 5, 70, 36,
];

const result = mergeSort(array);

console.log(result);
