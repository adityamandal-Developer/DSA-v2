const same = (arr1: number[], arr2: number[]): boolean => {
  if (arr1.length !== arr2.length) return false;

  const mapArr1 = createMap(arr1);
  const mapArr2 = createMap(arr2);

  console.log(mapArr1, mapArr2);
  for (let [key, _] of Object.entries(mapArr1)) {
    if (mapArr1[key] !== mapArr2[(Number(key) ** 2).toString()]) return false;
  }
  return true;
};

const createMap = (arr: number[]): Record<string, number> => {
  const map: Record<string, number> = {};
  for (let i = 0; i < arr.length; i++) {
    map[arr[i]] = map[arr[i]] ? map[arr[i]] + 1 : 1;
  }
  return map;
};

const a: number[] = [1, 2, 3];
const b: number[] = [4, 1, 9];

console.log(same(a, b));
