import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { changedPaths, keyFile } from "../tools/indexnow.mjs";

const story = (slug, extra = {}) => ({ slug, topic: "crm", title: slug, ...extra });

test("the IndexNow key file holds its own name", () => {
  const name = keyFile();
  assert.equal(fs.readFileSync(new URL("../public/" + name, import.meta.url), "utf8"), name.replace(".txt", ""));
});

test("a new article sends itself, the magazine and its topics", () => {
  const paths = changedPaths(
    ["src/content/articles.ts", "src/content/articles/b.mdx"],
    [story("a")],
    [story("b", { also: ["opinion"] }), story("a")],
  );
  assert.deepEqual(paths.sort(), ["/magazine", "/magazine/b", "/magazine/topic/crm", "/magazine/topic/opinion"]);
});

test("an edited text sends only that article", () => {
  assert.deepEqual(changedPaths(["src/content/articles/a.mdx"], [story("a"), story("b")], [story("a"), story("b")]), ["/magazine/a"]);
});

test("a removed article is sent so search engines can drop it", () => {
  assert.ok(changedPaths(["src/content/articles.ts"], [story("a"), story("b")], [story("b")]).includes("/magazine/a"));
});

test("changed pages are sent, except templates and the page hidden from search", () => {
  const files = [
    "src/app/(site)/page.tsx", "src/app/(site)/facebook-ads-agency/page.tsx", "src/app/(site)/apply/page.tsx",
    "src/app/(magazine)/magazine/[slug]/page.tsx", "README.md",
  ];
  assert.deepEqual(changedPaths(files, [story("a")], [story("a")]), ["/", "/facebook-ads-agency"]);
});
