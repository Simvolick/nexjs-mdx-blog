import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";

let server, origin, html;
before(async () => {
  const probe = createServer().listen(0, "127.0.0.1");
  await once(probe, "listening");
  const { port } = probe.address();
  probe.close();
  await once(probe, "close");
  origin = "http://127.0.0.1:" + port;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], { stdio: "inherit" });
  for (let attempt = 0; attempt < 80; attempt++) {
    if (server.exitCode !== null) break;
    const response = await fetch(origin).catch(() => null);
    if (response?.ok) {
      html = (await response.text()).split('<script>self.__next_f')[0];
      return;
    }
    await delay(125);
  }
  assert.fail("Run pnpm build before testing the production server.");
});
after(() => server?.kill());

test("the homepage shows results with every case closed", () => {
  assert.match(html, /<h1[^>]*>Facebook &amp;<br\s*\/>Instagram ads/);
  assert.ok(html.includes('href="https://ig.me/m/klimyadrintsev"'));
  assert.ok(html.includes('href="https://www.linkedin.com/in/klim-yadrintsev/"'));
  const items = Array.from(html.matchAll(/<details id="([^"]+)"><summary>(.*?)<\/summary>/gs));
  assert.deepEqual(items.map(item => item[1]), ["elyts", "allure-video", "allure-catalogue", "hong-kong-badminton"]);
  const visible = [
    ["ELYTS", "$1M+", "≈5%", "$1M annual ad budget", "cost per sale"],
    ["Magda Butrym", "10×", ">10<", "Sales"],
    ["+129%", "12,438", "Instagram", "Facebook"],
    ["Hong Kong Parkview", "Badminton", "WhatsApp", "CRM"],
  ];
  items.forEach(([, id, summary], index) => {
    for (const phrase of [...visible[index], "<img ", "View case"]) {
      assert.ok(summary.includes(phrase), id + " missing " + phrase);
    }
  });
  assert.doesNotMatch(html, /consulting|airtable|Ad concept|rally, Dad|175\.37|Eight Facebook receipts|719 plays|facebook\.com\/tr\?/i);
});

test("each case has a share link and a specific account of the work", () => {
  const cases = [
    ["elyts", "cost per acquisition (CPA)", "ELYTS · Summer 2020", "elyts-tailoring.webp"],
    ["allure-video", "Instagram Direct", "instagram.com/p/DZPuBhEAIIB/", "acquisition", "10"],
    ["allure-catalogue", "24 Jul – 19 Dec 2026", "28.86", "12.59"],
    ["hong-kong-badminton", "WhatsApp", "CRM", "hongkongparkview.com/events/multipurpose-court/"],
  ];
  for (const [id, ...content] of cases) {
    const section = html.split('<details id="' + id + '">')[1]?.split('</details>')[0];
    assert.ok(section, id);
    for (const phrase of ['href="#' + id + '"', ...content]) {
      assert.ok(section.includes(phrase), id + " missing " + phrase);
    }
  }
  assert.equal(html.match(/<dialog /g)?.length, 3);
});

test("catalogue comparison uses unrounded rates across the two placements", () => {
  const instagram = 6042 / 209366;
  const facebook = 6396 / 507976;
  assert.ok(html.includes("+" + Math.round((instagram / facebook - 1) * 100) + "%"));
  assert.ok(html.includes((6042 + 6396).toLocaleString("en-US")));
  for (const rate of [instagram, facebook]) assert.ok(html.includes((rate * 1000).toFixed(2)));
});

test("sharing image, portrait and case images are publicly served", async () => {
  const preview = html.match(/property="og:image" content="https:\/\/www\.klimy\.co(\/[^"]+)"/)?.[1];
  assert.ok(preview);
  await Promise.all([preview, "/klim.webp", "/allure-catalogue.jpg", "/allure-magda-butrym.jpg",
    "/allure-tee.webp", "/allure-shorts.webp", "/allure-portrait.webp", "/allure-detail.webp",
    "/elyts-street.webp", "/elyts-tailoring.webp", "/elyts-sport.webp", "/badminton-hong-kong.webp"].map(async path => {
    const response = await fetch(origin + path);
    assert.ok(response.ok, path);
    assert.match(response.headers.get("content-type"), /^image\//);
    assert.ok((await response.arrayBuffer()).byteLength > 10000);
  }));
});

test("previous URLs lead to the new site", async () => {
  await Promise.all(["/blog", "/blog/ecommerce-consulting", "/bio", "/landing/free-resources"].map(async path => {
    const response = await fetch(origin + path, { redirect: "manual" });
    assert.equal(response.status, 307);
    assert.equal(new URL(response.headers.get("location"), origin).href, origin + "/");
  }));
});
