import test from "node:test";
import assert from "node:assert/strict";
import { sample, run, transition } from "./public/engine.mjs";
test("reject incomplete and empty batches", () => {
  assert.throws(() => run([]));
  assert.throws(() => run([[""]]));
});
test("DataFlow Monitor sample and edge cases", () => {
  const result = run(sample);
  assert.equal(result.stats.Quarantined, 3);
  assert.equal(result.rows[4][4], "Late event");
});
