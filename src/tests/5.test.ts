import assert from "node:assert/strict";
import test from "node:test";
import { part1, } from "../5.ts";

test("part 1: [*9] -> 0", () => {
  assert.equal(part1("[*9]"), 0);
});

test("part 1: [9] [*9] [/2] [1->9] [oct] [bksp] -> 4268", () => {
  assert.equal(part1("[9] [*9] [/2] [1->9] [oct] [bksp]"), 4268);
});
