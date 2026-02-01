const linear_search = (arr: any[], value: string | number): number => {
  for (let i = 0; i <= arr.length - 1; i++) {
    if (arr[i] === value) return i;
  }
  return -1;
};

const usernames = ["xa22", "acvw1", "bbb", "cajco", 990123, "jsadj89c8d9"];
console.log(linear_search(usernames, "jsadj89c8d9"));
