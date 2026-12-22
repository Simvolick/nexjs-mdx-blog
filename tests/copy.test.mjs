import test from "node:test";
import assert from "node:assert/strict";
import { check, repeats, siteFiles } from "../tools/copy-check.mjs";

const results = siteFiles().map((file) => check(file));

test("no page has a known tell of generated copy", () => {
  const found = results.flatMap(({ file, fails }) => fails.map((f) => `${file}:${f.n} ${f.name}: ${f.text}`));
  assert.deepEqual(found, []);
});

test("no wording is shared between articles", () => {
  assert.deepEqual(repeats(results.filter(({ file }) => file.endsWith(".mdx"))), []);
});

test("the checker catches the usual tells", () => {
  const names = (text) => check("sample.mdx", text).fails.map((f) => f.name);
  assert.ok(names("It’s not a budget problem, it’s a strategy problem.").includes("not X but Y"));
  assert.ok(names("Unlock growth with seamless campaigns.").includes("marketing word"));
  assert.ok(names("We tested it. The result? Nobody bought.").includes("question used as a drumroll"));
  assert.ok(names("Ads work — sometimes.").includes("em dash"));
  assert.ok(names("Stop. Look at it. Then decide.").includes("three clipped sentences in a row"));
  assert.deepEqual(names("I spent $673 on ads for my own store last summer and nobody bought a thing."), []);
});
