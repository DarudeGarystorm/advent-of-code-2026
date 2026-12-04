import assert from "node:assert/strict";
import test from "node:test";
import { part1, part2 } from "../3.ts";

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
    assert.equal(part1(input), expected);
  });
});

const part2Examples = [
  {
    input: `#...#
.....
.....
.....
#...#`,
    expected: 1,
  },
  {
    input: `.#...
....#
.....
#....
...#.`,
    expected: 1,
  },
  {
    input: `..#..
.....
#...#
.....
..#..`,
    expected: 1,
  },
  {
    input: `....#..
.......
#......
.......
......#
.......
..#....`,
    expected: 1,
  },
  {
    input: `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,
    expected: 6,
  },
  {
    input: `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`,
    expected: 6,
  },
  {
    input: `#.###
.##.#
##.##
.#.#.
.##.#`,
    expected: 5,
  },
  {
    input: `#######
#######
#######
#######
#######
#######
#######`,
    expected: 196,
  },
];

part2Examples.forEach(({ input, expected }) => {
  test(`part 2: ${expected} from:\n${input}`, () => {
    assert.equal(part2(input), expected);
  });
});
