// const max_sum2 = (arr: number[], num: number): number | undefined | object => {
//   if (arr.length < num) return undefined;

//   let max: number = -Infinity;
//   let store_sub_array: number[] = [];

//   for (let i = 0; i < arr.length - num + 1; i++) {
//     let temp: number = 0;
//     let temp_store_sub_array: number[] = [];
//     for (let j = 0; j < num; j++) {
//       temp = arr[i + j] + temp;
//       temp_store_sub_array.push(arr[i + j]);
//     }
//     if (temp > max) {
//       max = temp;
//       store_sub_array = temp_store_sub_array;
//     }
//   }

//   return { max: max, store_sub_array: store_sub_array };
// };

const max_sum = (arr: number[], num: number): number | undefined => {
  if (arr.length < num) return undefined;

  let max: number = 0;
  let temp_max: number = 0;

  for (let i = 0; i < num; i++) {
    max += arr[i];
  }

  temp_max = max;
  for (let i = num; i < arr.length; i++) {
    temp_max = temp_max - arr[i - num] + arr[i];
    max = Math.max(max, temp_max);
  }
  return max;
};
console.log(max_sum([2, 6, 9, 2, 1, 8, 5, 6, 3], 3));
// console.log(max_sum2([2, 6, 9, 2, 1, 8, 5, 6, 3], 3));
