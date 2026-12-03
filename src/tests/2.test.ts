import assert from "node:assert/strict";
import test from "node:test";
import { part2, solve2 } from "../2.ts";

test("part 1 examples", () => {
  assert.equal(solve2("obbvb"), 16);
  assert.equal(solve2("roygbv"), 11);
  assert.equal(solve2("vbgyor"), 30);
  assert.equal(solve2("vvvvvv"), 35);
  assert.equal(solve2("rrbbyy"), 32);
  assert.equal(solve2("rvvvbg"), 33);
});

test("part 2 examples", () => {
  assert.equal(part2("rybryb"), 32);
  assert.equal(part2("vrvbvg"), 33);
  assert.equal(part2("groovyyoyo"), 55);
  assert.equal(part2("roygbvroygbvroygbv"), 103);
});
