const checkOdds = (arr: number[]) => {
  if (arr.length === 0) return -1;
  if (arr[arr.length - 1] % 2 !== 0) {
    return arr[arr.length - 1];
  }
  arr.pop();

  return checkOdds(arr);
};

console.log(checkOdds([2, 2, 7, 2, 4, 4, 4, 6, 2]));

const sumNum = (num: number): number => {
  if (num === 1) return 1;

  return num + sumNum(num - 1);
};

console.log(sumNum(10));
// 4:39
