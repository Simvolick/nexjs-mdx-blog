import test from "node:test";
import assert from "node:assert/strict";
import { breakEven } from "../src/content/break-even.mjs";

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 0.005, actual + " is not " + expected);

test("the worked example in the ROAS article", () => {
  const { kept, roas, reported, profit } = breakEven({ order: 150, margin: 55, returns: 20, handling: 8, cpa: 37 });
  near(kept, 64.4);
  near(roas, 2.33);
  near(reported, 4.054);
  near(profit, 27.4);
});

test("the break-even table in the ROAS article", () => {
  const table = { 30: [3.33, 4.17, 4.76, 5.56], 40: [2.5, 3.13, 3.57, 4.17], 50: [2, 2.5, 2.86, 3.33], 60: [1.67, 2.08, 2.38, 2.78] };
  for (const [margin, row] of Object.entries(table)) {
    [0, 20, 30, 40].forEach((returns, index) => {
      const { roas } = breakEven({ order: 100, margin: Number(margin), returns, handling: 0, cpa: 10 });
      assert.ok(Math.abs(roas - row[index]) <= 0.0051, margin + "% margin, " + returns + "% returns");
    });
  }
});

test("orders that lose money before ads have no break-even ROAS", () => {
  assert.equal(breakEven({ order: 20, margin: 10, returns: 50, handling: 9, cpa: 5 }).roas, null);
  assert.equal(breakEven({ order: 20, margin: 50, returns: 0, handling: 0, cpa: 0 }).reported, null);
});
