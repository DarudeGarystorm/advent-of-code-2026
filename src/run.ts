import { getData } from "./helpers/loadFile.ts";

type DayModule = Record<string, unknown>;

export async function runDay(day: number, part: 1 | 2, input?: string): Promise<number> {
  const module = await import(`./${day}.ts`) as DayModule;
  const solve = module[`part${part}`];

  const puzzleInput = input ?? await getData(day);
  const result = (solve as (input: string) => unknown)(puzzleInput);

  if (typeof result !== "number") {
    throw new Error(`Day ${day} part ${part} did not return a number`);
  }

  return result;
}

const isMain = process.argv[1]?.endsWith("/src/run.ts");

if (isMain) {
  const day = Number.parseInt(process.argv[2] ?? "", 10);
  const part = Number.parseInt(process.argv[3] ?? "", 10);

  if (part !== 1 && part !== 2) {
    throw new Error("Usage: node src/run.ts <day> <1|2> [input]");
  }

  const input = process.argv[4];
  console.log(await runDay(day, part, input));
}
