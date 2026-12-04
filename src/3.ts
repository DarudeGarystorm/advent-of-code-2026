const countSquares = (i: number, j: number, g: string[]): number => {
  let x = 1, count = 0;

  while (g[i + x]?.[j + x] !== undefined) {
    count += g[i + x][j] == '#' && g[i][j + x] == '#' && g[i + x][j + x] == '#' ? 1 : 0;
    x++;
  }
  
  return count;
}

const countSkewedSquares = (i: number, j: number, g: string[]): number => {
  let count = 0;

  for (let dy = 1; i + dy < g.length && j + dy < g[0].length; dy++) {
    for (let dx = 0; j + dx >= 0 && i - dx < g.length; dx--) {
      count += g[i + dy]?.[j + dx] == '#' && g[i - dx]?.[j + dy] == '#' && g[i + dy - dx]?.[j + dx + dy] == '#' ? 1 : 0;
    }
  }

  return count;
}

const solve = (program: string, countMethod: (i: number, j: number, g: string[]) => number): number => {
  const g = program.split('\n');

  let count = 0;

  for (let i = 0; i < g.length; i++) {
    for (let j = 0; j < g[0].length; j++) {
      if (g[i][j] == '#') {
        count += countMethod(i, j, g);
      }
    }
  }

  return count;
}

export function part1(program: string): number {
  return solve(program, countSquares);
}

export function part2(program: string): number {
  return solve(program, countSkewedSquares);
}