const binary_search = (arr: number[], value: number): number => {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    // console.log(mid);
    if (arr[mid] === value) return mid;

    if (arr[mid] > value) {
      high = mid - 1;
    } else if (arr[mid] < value) {
      low = mid + 1;
    }
  }

  return -1;
};

console.log(binary_search([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 14], 10));
// 3:48
