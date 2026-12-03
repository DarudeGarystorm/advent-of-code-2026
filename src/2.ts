import { loadString } from "./helpers/loadFile.ts";
import { fileURLToPath } from "node:url";

const waypoints = 'roygbv';

export function solve2(program: string): number {
  let i = 0, l = 0;

  for (const c of program) {
    const j = waypoints.indexOf(c);
    if (i == j) {
      l += waypoints.length;
    } else if (i < j) {
      l += j - i;
    } else {
      // example: going from v to b (should be 5)
      // 6 + 4 - 5 = 5
      l += waypoints.length + j - i;
    }
    i = j;
  }

  return l;
}

export function part2(program: string): number {
  const order = 'rvbgyo';

  return solve2(program
    .split('')
    .toSorted((a, b) => order.indexOf(a) - order.indexOf(b))
    .join('')
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const program = process.argv[2] ?? await loadString('2');
  console.log(solve2(program.trim()));
  console.log(part2(program.trim()));
}