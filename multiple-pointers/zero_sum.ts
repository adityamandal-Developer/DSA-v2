/**
 * @Question:
 *
 * Write a function called zeroSum which accepts a sorted array of integers.
 * The function should find the first pair where the sum is 0.
 * Return an array that includes both values that sum to zero or undefined if a pair does not exist.
 */

const zero_sum = (arr: number[]): [number, number] | undefined => {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum: number = arr[left] + arr[right];
    if (sum === 0) return [arr[left], arr[right]];

    if (sum > 0) {
      right--;
    } else {
      left++;
    }
  }

  return undefined;
};

console.log(zero_sum([-3, -2, -1, 0, 1, 2, 3]));
console.log(zero_sum([-2, 0, 1, 3]));
console.log(zero_sum([1, 2, 3]));
console.log(zero_sum([-3, -2, -1, 0, 0, 1.1, 1.3, 4, 5, 6]));
