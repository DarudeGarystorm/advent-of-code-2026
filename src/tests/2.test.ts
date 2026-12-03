import assert from "node:assert/strict";
import test from "node:test";
import { solve2 } from "../2.ts";

test("examples", () => {
  assert.equal(solve2("obbvb"), 16);
  assert.equal(solve2("roygbv"), 11);
  assert.equal(solve2("vbgyor"), 30);
  assert.equal(solve2("vvvvvv"), 35);
});
