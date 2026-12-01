import { loadIntsByLine } from "./helpers/loadFile.ts";

let input1 = await loadIntsByLine('1a');

const counts = new Map<number, number>();

for (const num of input1) {
  counts.set(num, (counts.get(num) ?? 0) + 1);
}

const answer = Array.from(counts)
  .sort(([, countA], [, countB]) => countB - countA)
  .slice(0, 3)
  .map(([num]) => num)
  .reduce((total, cur) => total * cur, 1);

console.log(answer)