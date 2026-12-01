import { readFile } from 'node:fs/promises';

export async function loadIntsByLine(problem: string): Promise<number[]> {
  const data = await readFile(`./input/${problem}.txt`, 'utf8');
  return data
    .split('\n')
    .map((s: string) => Number.parseInt(s, 10));
}