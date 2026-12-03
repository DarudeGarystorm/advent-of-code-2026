import assert from "node:assert/strict";
import test from "node:test";
import { solve3 } from "../3.ts";

const part1Examples = [
  {
    input: `#...#
.....
.....
.....
#...#`,
    expected: 1,
  },
  {
    input: `.#..#
.....
.....
.#..#
.....`,
    expected: 1,
  },
  {
    input: `.....
.....
.##..
.##..
.....`,
    expected: 1,
  },
  {
    input: `#.###
.##.#
##.##
.#.#.
.##.#`,
    expected: 1,
  },
  {
    input: `#..#
.##.
.##.
#..#`,
    expected: 2,
  },
  {
    input: `#...#
.....
..#.#
.....
#.#.#`,
    expected: 2,
  },
  {
    input: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
    expected: 2,
  },
  {
    input: `.##..
.##.#
.....
#.##.
..##.`,
    expected: 2,
  },
  {
    input: `#.#.#
.....
#.#.#
.....
#.#.#`,
    expected: 5,
  },
  {
    input: `#####
#####
#####
#####
#####`,
    expected: 30,
  },
];

part1Examples.forEach(({ input, expected }) => {
  test(`part 1: ${expected} from:\n${input}`, () => {
    assert.equal(solve3(input), expected);
  });
});
