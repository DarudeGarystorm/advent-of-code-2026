import { loadIntsByLine } from "./helpers/loadFile.ts";

let input = await loadIntsByLine('1');

const counts = new Map<number, number>();

for (const num of input) {
  counts.set(num, (counts.get(num) ?? 0) + 1);
}

const sorted = Array.from(counts)
  .sort(([, countA], [, countB]) => countB - countA)
  .map(([num]) => num);

const topThreeMultiplied = sorted
  .slice(0, 3)
  .reduce((total, cur) => total * cur, 1);

const bottomThreeMultiplied = sorted
  .slice(-3)
  .reduce((total, cur) => total * cur, 1);

console.log(topThreeMultiplied, bottomThreeMultiplied);