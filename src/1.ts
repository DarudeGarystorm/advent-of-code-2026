import { parseInts } from "./helpers/loadFile.ts";

export function part1(input: string): number {
  const counts = new Map<number, number>();

  for (const num of parseInts(input)) {
    counts.set(num, (counts.get(num) ?? 0) + 1);
  }

  const sorted = Array.from(counts)
    .sort(([, countA], [, countB]) => countB - countA)
    .map(([num]) => num);

  return sorted
    .slice(0, 3)
    .reduce((total, cur) => total * cur, 1);
}

export function part2(input: string): number {
  const counts = new Map<number, number>();

  for (const num of parseInts(input)) {
    counts.set(num, (counts.get(num) ?? 0) + 1);
  }

  const sorted = Array.from(counts)
    .sort(([, countA], [, countB]) => countB - countA)
    .map(([num]) => num);

  return sorted
    .slice(-3)
    .reduce((total, cur) => total * cur, 1);
}