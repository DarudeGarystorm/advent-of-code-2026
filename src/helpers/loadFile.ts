import { readFile } from 'node:fs/promises';

const getData = (p: string) => readFile(`./input/${p}.txt`, 'utf8');

export async function loadIntsByLine(problem: string): Promise<number[]> {
  const data = await getData(problem);
  return data
    .split('\n')
    .map((s: string) => Number.parseInt(s, 10));
}

export function loadString(problem: string): Promise<string> {
  return getData(problem); 
}