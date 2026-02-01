import { log } from "../log";

const countUniqueValues = (arr: number[]): number => {
  if (arr.length === 0) return 0;
  let left = 1;
  let count = 1;

  while (left <= arr.length - 1) {
    if (arr[left] !== arr[left - 1]) count++;
    left++;
  }

  return count;
};

const countUniqueValues2 = (arr: number[]): number => {
  if (arr.length === 0) return 0;
  let i = 0;

  for (let j = 1; j < arr.length; j++) {
    if (arr[i] !== arr[j]) {
      i++;
      arr[i] = arr[j];
    }
  }

  return i + 1;
};

log(countUniqueValues2([1, 1, 1, 1, 1, 1, 1, 2]));
log(countUniqueValues2([1, 2, 3, 4, 4, 4, 7, 7, 12, 12, 13]));
log(countUniqueValues2([-2, -1, -1, 0, 1]));
log(countUniqueValues2([]));
//3:19
