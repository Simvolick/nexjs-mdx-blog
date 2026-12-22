#!/usr/bin/env node
/**
 * Tells Bing and the other IndexNow search engines which pages changed. Google doesn't use IndexNow.
 *
 *   pnpm indexnow --since <commit>   pages that differ between that commit and this one
 *   pnpm indexnow --all              every page in the live sitemap
 *   add --dry-run to print the list without sending it
 *
 * .github/workflows/indexnow.yml runs the first form after each production deployment.
 * The key is public by design: it only proves that the sender can put a file on the site.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { articles } from "../src/content/articles.ts";
import { SITE } from "../src/content/site.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const LIST = "src/content/articles.ts";

export const keyFile = () => {
  const names = fs.readdirSync(path.join(ROOT, "public")).filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
  if (names.length !== 1) throw new Error(`Expected one IndexNow key file in public/, found ${names.length}.`);
  return names[0];
};

/** Paths to send, given the changed files and the article list before and after. */
export function changedPaths(files, before, after) {
  const paths = new Set();
  const topics = (article) => [article.topic, ...(article.also ?? [])];
  const old = new Map(before.map((article) => [article.slug, article]));
  const now = new Map(after.map((article) => [article.slug, article]));

  for (const slug of new Set([...old.keys(), ...now.keys()])) {
    const [was, is] = [old.get(slug), now.get(slug)];
    const listing = JSON.stringify(was) !== JSON.stringify(is);
    if (listing || files.includes(`src/content/articles/${slug}.mdx`)) paths.add(`/magazine/${slug}`);
    if (!listing) continue;
    paths.add("/magazine");
    for (const article of [was, is]) {
      if (article) topics(article).forEach((topic) => paths.add(`/magazine/topic/${topic}`));
    }
  }

  for (const file of files) {
    const page = file.match(/^src\/app\/\([^)]+\)((?:\/[a-z0-9-]+)*)\/page\.tsx$/);
    if (page && page[1] !== "/apply") paths.add(page[1] || "/");
  }
  return [...paths];
}

const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

async function articlesAt(commit) {
  if (!git("ls-tree", "--name-only", commit, "--", LIST).trim()) return [];
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "indexnow-"));
  try {
    const file = path.join(folder, "articles.mts");
    fs.writeFileSync(file, git("show", `${commit}:${LIST}`));
    return (await import(pathToFileURL(file).href)).articles;
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
}

async function since(commit) {
  const files = git("diff", "--name-only", "--no-renames", commit, "HEAD").split("\n").filter(Boolean);
  return changedPaths(files, await articlesAt(commit), articles).map((page) => SITE + page);
}

async function everyPage() {
  const response = await fetch(`${SITE}/sitemap.xml`);
  if (!response.ok) throw new Error(`The live sitemap answered ${response.status}.`);
  return Array.from((await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
}

async function main(args) {
  const commit = args[args.indexOf("--since") + 1];
  let urls;
  if (args.includes("--all")) urls = await everyPage();
  else if (args.includes("--since") && commit && !commit.startsWith("-")) urls = await since(commit);
  else throw new Error("Use --all or --since <commit>.");

  if (!urls.length) return console.log("No page changed. Nothing to send.");
  console.log(urls.join("\n"));
  if (args.includes("--dry-run")) return console.log(`\n${urls.length} pages, not sent.`);

  const name = keyFile();
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE).host, key: path.parse(name).name, keyLocation: `${SITE}/${name}`, urlList: urls,
    }),
  });
  // 200: received. 202: received, and the key file will be checked.
  if (!response.ok) throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
  console.log(`\n${urls.length} pages sent. IndexNow answered ${response.status}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main(process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
