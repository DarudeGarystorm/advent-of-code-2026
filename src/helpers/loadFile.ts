import { readFile } from 'node:fs/promises';

export const getData = (day: number | string): Promise<string> =>
  readFile(`./input/${day}.txt`, 'utf8');

export async function loadIntsByLine(problem: string): Promise<number[]> {
  return parseInts(await getData(problem));
}

export function parseInts(input: string): number[] {
  return input
    .split(/\r?\n/)
    .filter((line) => line.trim() !== '')
    .map((line) => Number.parseInt(line, 10));
}

export function loadString(problem: string): Promise<string> {
  return getData(problem); 
}