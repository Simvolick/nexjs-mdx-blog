import test from "node:test";
import assert from "node:assert/strict";
import { orderTarget } from "../src/content/proposal.mjs";

const sample = { budget: "3000", fee: "2000", contribution: "125" };

test("the sample includes the management fee and rounds up only partial orders", () => {
  assert.deepEqual(orderTarget(sample), { total: 5000, orders: 40, pauseAt: 375 });
  assert.deepEqual(orderTarget({ ...sample, budget: "3000.01" }), { total: 5000.01, orders: 41, pauseAt: 375 });
  assert.deepEqual(orderTarget({ ...sample, fee: "0" }), { total: 3000, orders: 24, pauseAt: 375 });
  assert.deepEqual(orderTarget({ budget: "0.10", fee: "0.20", contribution: "0.1" }), { total: 0.3, orders: 3, pauseAt: 0.1 });
});
test("an incomplete or invalid entry never gives a target", () => {
  for (const key of Object.keys(sample)) {
    for (const value of ["", "-1", "0.001", "1e999", "abc", "10000000"]) {
      assert.equal(orderTarget({ ...sample, [key]: value }), null);
    }
  }
  assert.equal(orderTarget({ ...sample, contribution: "0" }), null);
  assert.equal(orderTarget({ ...sample, budget: "0" }), null);
});
