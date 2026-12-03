import assert from "node:assert/strict";
import test from "node:test";
import { part2, solve2 } from "../2.ts";

const part1Examples = [
  { input: "obbvb", expected: 16 },
  { input: "roygbv", expected: 11 },
  { input: "vbgyor", expected: 30 },
  { input: "vvvvvv", expected: 35 },
  { input: "rrbbyy", expected: 32 },
  { input: "rvvvbg", expected: 33 },
];

const part2Examples = [
  { input: "rybryb", expected: 32 },
  { input: "vrvbvg", expected: 33 },
  { input: "groovyyoyo", expected: 55 },
  { input: "roygbvroygbvroygbv", expected: 103 },
];

part1Examples.forEach(({ input, expected }) => {
  test(`part 1: ${input} -> ${expected}`, () => {
    assert.equal(solve2(input), expected);
  });
});

part2Examples.forEach(({ input, expected }) => {
  test(`part 2: ${input} -> ${expected}`, () => {
    assert.equal(part2(input), expected);
  });
});
