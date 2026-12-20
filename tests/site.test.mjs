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

test("portfolio, contact links and cases render without client scripts", () => {
  assert.match(html, /<h1[^>]*>I run Facebook/);
  assert.match(html, /href="https:\/\/ig.me\/m\/klimyadrintsev"/);
  assert.match(html, /href="https:\/\/www.linkedin.com\/in\/klim-yadrintsev\/"/);
  assert.match(html, /instagram.com\/p\/DZPuBhEAIIB/);
  assert.equal(html.match(/<details /g)?.length, 4);
  assert.match(html, /7,009 link clicks/);
  assert.match(html, /719 plays/);
  assert.match(html, /ELYTS/);
  assert.doesNotMatch(html, /consulting|airtable|Airtable|ROAS|facebook\.com\/tr\?/i);
});

test("each case has a link, a visual and supporting details", () => {
  const cases = [
    ["allure-catalogue", "allure-catalogue.jpg", "Next catalogue image", "allure-tee.webp", "allure-shorts.webp", "5,202", "12% cheaper"],
    ["allure-video", "allure-magda-butrym.jpg", "allure-detail.webp", "allure-portrait.webp", "698 came from Facebook", "Instagram Direct"],
    ["elyts", "elyts-street.webp", "elyts-sport.webp", "Eight Facebook receipts", "17,476"],
    ["hong-kong-badminton", "badminton-hong-kong.webp", "Ad concept", "Headline B", "rally, Dad.", "hongkongparkview.com/events/multipurpose-court/"],
  ];
  for (const [id, ...content] of cases) {
    const section = html.split('<details id="' + id + '">')[1]?.split('</details>')[0];
    assert.ok(section, id);
    for (const phrase of ['<img ', 'href="#' + id + '"', ...content]) {
      assert.ok(section.includes(phrase), id + " missing " + phrase);
    }
  }
});

test("sharing image, portrait and case images are publicly served", async () => {
  const preview = html.match(/property="og:image" content="https:\/\/www\.klimy\.co(\/[^"]+)"/)?.[1];
  assert.ok(preview);
  await Promise.all([preview, "/klim.webp", "/allure-catalogue.jpg", "/allure-magda-butrym.jpg",
    "/allure-tee.webp", "/allure-shorts.webp", "/allure-portrait.webp", "/allure-detail.webp",
    "/elyts-street.webp", "/elyts-sport.webp", "/badminton-hong-kong.webp"].map(async path => {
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
