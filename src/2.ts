const waypoints = 'roygbv';

export function part1(program: string): number {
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

  return part1(program
    .split('')
    .toSorted((a, b) => order.indexOf(a) - order.indexOf(b))
    .join('')
  );
}