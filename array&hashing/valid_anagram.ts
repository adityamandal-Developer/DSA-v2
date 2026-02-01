/**
 * @info https://neetcode.io/problems/is-anagram/solution
 */

const a = "racecar";
const b = "carracexx";

const s = "jar";
const t = "rja";

const c = "";
const d = "";

class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {boolean}
   */
  isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) return false;

    const hash_s = this.createHash(s);
    const hash_t = this.createHash(t);

    for (let [key, _] of Object.entries(hash_s)) {
      if (hash_s[key] !== hash_t[key]) return false;
    }

    return true;
  }

  createHash(str: string): Record<string, number> {
    const hash: Record<string, number> = {};
    for (let i = 0; i < str.length; i++) {
      hash[str[i]] = hash[str[i]] ? hash[str[i]] + 1 : 1;
    }
    return hash;
  }
}

const solution = new Solution();

console.log(solution.isAnagram(s, t));
console.log(solution.isAnagram(a, b));
console.log(solution.isAnagram(c, d));

// const isAnagram = (s: string, t: string) => {
//   //check if both length matches
//   if (s.length !== t.length) return false;

//   // first am going to create hash for both the strings
//   const hash_s = createHash(s);
//   const hash_t = createHash(t);

//   // check if both hash matches
//   for (let [key, _] of Object.entries(hash_s)) {
//     if (hash_s[key] !== hash_t[key]) return false;
//   }

//   return true;
// };

// function createHash(str: string) {
//   const hash = {};
//   for (let i = 0; i < str.length; i++) {
//     hash[str[i]] = hash[str[i]] ? hash[str[i]] + 1 : 1;
//   }
//   return hash;
// }

// console.log(isAnagram(s, t));

// const hash_a = {
//   r: 2,
//   a: 2,
//   c: 2,
//   e: 1,
// };

// const hash_b = {
//   c: 2,
//   a: 2,
//   r: 2,
//   e: 1,
// };

// const hash_new = createHash(s);
// console.log(hash_new);
// console.log(hash_a["c"]);
// console.log(hash_a["r"]);
