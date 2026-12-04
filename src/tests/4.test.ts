import assert from "node:assert/strict";
import test from "node:test";
import { part1, part2 } from "../4.ts";

const sampleBarcodes = [
  { input: "rgbrgbrgbr", expected: 3 },
  { input: "?rv", expected: 2 },
  { input: "o??v???y", expected: 5 },
  { input: "??bg?v??", expected: 4 },
  { input: "??b?????", expected: 1 },
  { input: "???", expected: 1 },
];

sampleBarcodes.forEach(({ input, expected }) => {
  test(`part 1: ${input} -> ${expected}`, () => {
    assert.equal(part1(input), expected);
  });
});

test("part 1: all sample barcodes -> 16", () => {
  const input = sampleBarcodes.map(({ input }) => input).join("\n");
  assert.equal(part1(input), 16);
});
