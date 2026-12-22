import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { recentPages } from "../src/content/recent-pages.mjs";

const read = (path) => fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
const now = new Date("2026-12-22T06:30:00Z");
const story = (slug, published, extra = {}) => ({ slug, published, topic: "crm", ...extra });

test("the IndexNow key matches its public file", () => {
  const key = read("src/app/api/indexnow/route.ts").match(/KEY = "([0-9a-f]{32})"/)[1];
  assert.equal(read(`public/${key}.txt`), key);
});

test("new and updated articles are sent with the pages that list them", () => {
  const articles = [
    story("today", "2026-12-22", { also: ["opinion"] }),
    story("yesterday", "2026-12-21"),
    story("updated", "2026-11-02", { updated: "2026-12-21", topic: "failures" }),
    story("old", "2026-12-20"),
  ];
  assert.deepEqual(recentPages(articles, now), [
    "/magazine/today", "/magazine/yesterday", "/magazine/updated", "/magazine",
    "/magazine/topic/crm", "/magazine/topic/opinion", "/magazine/topic/failures",
  ]);
});

test("nothing is sent when no article is new", () => {
  assert.deepEqual(recentPages([story("old", "2026-12-20")], now), []);
});
