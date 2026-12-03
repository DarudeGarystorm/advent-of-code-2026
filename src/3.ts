import { loadString } from "./helpers/loadFile.ts";
import { fileURLToPath } from "node:url";

const countSquares = (i: number, j: number, g: string[]): number => {
  let x = 1, count = 0;

  while (g[i + x]?.[j + x] !== undefined) {
    count += g[i][j] == '#' && g[i + x][j] == '#' && g[i][j + x] == '#' && g[i + x][j + x] == '#' ? 1 : 0;
    x++;
  }
  
  return count;
}

export function solve3(program: string): number {
  const g = program.split('\n');

  let count = 0;

  for (let i = 0; i < g.length; i++) {
    for (let j = 0; j < g[0].length; j++) {
      if (g[i][j] == '#') {
        count += countSquares(i, j, g);
      }
    }
  }

  return count;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const program = process.argv[2] ?? await loadString('3');
  console.log(solve3(program));
}