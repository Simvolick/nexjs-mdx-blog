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
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
    stdio: "inherit",
  });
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
  const intro = html.split('<section class="intro"')[1]?.split("</section>")[0];
  assert.ok(intro);
  const headline = intro.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1].replace(/<[^>]*>/g, "");
  assert.equal(headline, "I run Facebook &amp; Instagram ads.");
  for (const phrase of ["I’m Klim Yadrintsev", "$1M annual ad budget", "the fashion retailer I founded", "small businesses", "/klim-yadrintsev.jpg", "/facebook-ads-agency", "/klim-yadrintsev"]) {
    assert.ok(intro.includes(phrase), phrase);
  }
  assert.ok(html.includes('href="https://ig.me/m/klimyadrintsev"'));
  assert.ok(html.includes('href="https://www.linkedin.com/in/klim-yadrintsev/"'));
  const items = Array.from(html.matchAll(/<details id="([^"]+)"><summary>(.*?)<\/summary>/gs));
  assert.deepEqual(items.map(item => item[1]), ["elyts", "allure-video", "allure-catalogue", "hong-kong-badminton"]);
  const visible = [
    ["ELYTS", "$1M+", "≈5%", "$1M annual ad budget", "cost per sale"],
    ["Magda Butrym", "10×", "Return on ad spend"],
    ["Allure", "Catalogue ads", "Shop the look", "direct link"],
    ["Hong Kong Parkview", "Badminton", "WhatsApp", "CRM"],
  ];
  items.forEach(([, id, summary], index) => {
    for (const phrase of [...visible[index], "<img ", "View case"]) {
      assert.ok(summary.includes(phrase), id + " missing " + phrase);
    }
  });
  assert.doesNotMatch(html, /consulting|airtable|Ad concept|rally, Dad|175\.37|Eight Facebook receipts|719 plays|facebook\.com\/tr\?/i);
});

test("featured work leads to an existing case and describes the result without JavaScript", () => {
  const reel = html.split('<section class="showcase"')[1]?.split("</section>")[0];
  assert.ok(reel);
  for (const part of ['href="#elyts"', 'ELYTS', 'about $5 on ads', '$100 in revenue', '/elyts-street.webp',
    '/elyts-tailoring.webp', '/elyts-sport.webp', 'Previous campaign', 'Next campaign']) {
    assert.ok(reel.includes(part), part);
  }
  assert.ok(html.includes('<details id="elyts">'));
  assert.match(html, /I write the ads, brief your designer and manage the campaigns myself/);
});

test("the homepage tells search engines who runs the site", () => {
  const { "@graph": graph } = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.deepEqual(graph.map(item => item["@type"]), ["WebSite", "Organization", "Person", "VideoObject"]);
  assert.ok(graph[3].transcript && graph[3].duration === "PT42S");
  assert.ok(html.includes("youtube.com/shorts/FJiD2yY2GZM"));
  assert.ok(html.includes('href="/magazine/how-many-ads-per-ad-set"'));
  assert.doesNotMatch(html, /<iframe/);
  assert.equal(graph[2].image, "https://www.klimy.co/klim-yadrintsev.jpg");
  for (const key of ["name", "url", "logo", "sameAs"]) assert.ok(graph[1][key]?.length, key);
});

test("each case has a share link and a specific account of the work", () => {
  const cases = [
    ["elyts", "cost per acquisition (CPA)", "ELYTS · Summer 2020", "elyts-tailoring.webp"],
    ["allure-video", "Instagram Direct", "instagram.com/p/DZPuBhEAIIB/", "every $1", "$10 in sales"],
    ["allure-catalogue", "24 Jul – 19 Dec 2026", "Sporty", "/magazine/facebook-ads-vs-instagram-ads"],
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

test("catalogue placement data stays in the analysis and is calculated from unrounded rates", async () => {
  const instagram = 6042 / 209366;
  const facebook = 6396 / 507976;
  const comparison = await (await fetch(origin + "/magazine/facebook-ads-vs-instagram-ads")).text();
  assert.ok(comparison.includes(Math.round((instagram / facebook - 1) * 100) + "%"));
  assert.ok(comparison.includes((6042 + 6396).toLocaleString("en-US")));
  for (const rate of [instagram, facebook]) assert.ok(comparison.includes((rate * 1000).toFixed(2)));
  assert.doesNotMatch(html, /12,438|landing page views|small sample|bigger budget would bring/i);
});

test("sharing image, portrait and case images are publicly served", async () => {
  const preview = html.match(/property="og:image" content="https:\/\/www\.klimy\.co(\/[^"]+)"/)?.[1];
  assert.ok(preview);
  assert.match(html, /src="\/parkview-court.svg"/);
  const drawing = await fetch(origin + "/parkview-court.svg");
  assert.match(drawing.headers.get("content-type"), /^image\/svg/);
  assert.ok((await drawing.text()).includes("<svg"));
  await Promise.all([preview, "/klim-yadrintsev.jpg", "/klim-at-work.webp", "/allure-catalogue.jpg", "/allure-magda-butrym.jpg",
    "/allure-tee.webp", "/allure-shorts.webp", "/allure-portrait.webp", "/allure-detail.webp",
    "/elyts-street.webp", "/elyts-tailoring.webp", "/elyts-sport.webp", "/badminton-hong-kong.webp"].map(async path => {
    const response = await fetch(origin + path);
    assert.ok(response.ok, path);
    assert.match(response.headers.get("content-type"), /^image\//);
    assert.ok((await response.arrayBuffer()).byteLength > 10000);
  }));
});

test("previous URLs lead to the new site", async () => {
  const moves = [
    ["/blog", 308, "/magazine"],
    ["/blog/ecommerce-consulting", 308, "/magazine/fashion-ecommerce-consultant"],
    ["/bio", 308, "/klim-yadrintsev"],
    ["/blog/nano-influencers-and-social-media-marketing", 308, "/magazine/nano-influencers"],
    ["/blog/benefits-of-walking", 308, "/klim-yadrintsev"],
    ["/landing/free-resources", 307, "/"],
  ];
  await Promise.all(moves.map(async ([path, status, target]) => {
    const response = await fetch(origin + path, { redirect: "manual" });
    assert.equal(response.status, status, path);
    assert.equal(new URL(response.headers.get("location"), origin).pathname, target, path);
  }));
});

const pages = async () => {
  const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
  const paths = Array.from(sitemap.matchAll(/<loc>https:\/\/www\.klimy\.co([^<]*)<\/loc>/g), match => match[1] || "/");
  return Promise.all(paths.map(async path => {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    return { path, html: (await response.text()).split("<script>self.__next_f")[0] };
  }));
};
const text = html => html.replace(/&amp;/g, "&").replace(/&#x27;/g, "'");

test("every indexed page has its own title, description, canonical and working links", async () => {
  const all = await pages();
  assert.ok(all.length >= 14);
  const titles = new Set(), links = new Set(), images = new Set();
  for (const { path, html } of all) {
    const title = text(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
    const description = text(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
    assert.ok(title && title.length <= 62, path + ": " + title);
    assert.ok(!titles.has(title), "Repeated title: " + title);
    titles.add(title);
    assert.ok(description.length >= 50 && description.length <= 165, path + ": description of " + description.length);
    assert.equal(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1].replace("https://www.klimy.co", "") || "/", path);
    assert.doesNotMatch(html, /\/klim\.webp/);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, path + " h1");
    assert.doesNotMatch(html, /noindex/, path);
    const shared = name => text(html.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`))?.[1] ?? "");
    assert.equal(shared("og:url").replace("https://www.klimy.co", "") || "/", path, path + " og:url");
    for (const name of ["og:title", "og:description", "og:image", "twitter:title", "twitter:image"]) assert.ok(shared(name), path + " " + name);
    assert.equal(shared("twitter:title"), shared("og:title"), path + " shares two different titles");
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json);
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#]*)/g)) links.add(href);
    for (const [, src] of html.matchAll(/<img [^>]*src="(\/[^"]+)"/g)) images.add(text(src));
  }
  await Promise.all([...links, ...images].map(async target => assert.ok((await fetch(origin + target)).ok, target)));
});

test("the profile, management and proposal pages are linked and distinct", async () => {
  const site = await pages();
  const expected = {
    "/klim-yadrintsev": ["ProfilePage", "linkedin.com/feed/update/", "2015", "2023", "Querion.ai", "Sfilato", "Allure", "/magazine/facebook-ads-clicks-but-no-sales"],
    "/facebook-ads-agency": ['"@type":"Service"', "brief your designer", "Every week", "pay Meta directly"],
    "/proposal": ["Sample proposal", "figures are examples", "Monthly management fee", "Print proposal", "40 orders"],
  };
  for (const [page, phrases] of Object.entries(expected)) {
    const pageHtml = site.find(item => item.path === page)?.html;
    assert.ok(pageHtml, "Missing from sitemap: " + page);
    for (const phrase of phrases) assert.ok(pageHtml.replaceAll("<!-- -->", "").includes(phrase), page + " missing " + phrase);
  }
  for (const { path, html } of site.filter(item => !item.path.startsWith("/magazine"))) {
    const header = html.split('<header class="mast">')[1]?.split("</header>")[0];
    for (const link of [...Object.keys(expected), "/#work", "/magazine", "/apply"]) {
      assert.ok(header?.includes('href="' + link + '"'), path + " missing " + link);
    }
    assert.ok(html.includes('href="https://www.linkedin.com/in/klim-yadrintsev/"'));
  }
});

test("magazine navigation and booking proof give readers a way back to the source", async () => {
  const all = await pages();
  const profile = all.find(page => page.path === "/klim-yadrintsev").html;
  assert.match(profile, /id="elyts-messaging"/);
  assert.match(profile, /https:\/\/mindbox.ru\/journal\/cases\/elyts\//);
  assert.match(profile, /March 2018 to December 2020/);
  for (const { path, html } of all) {
    assert.doesNotMatch(html, /\b(?:ten|10) sales\b/i, path);
    if (!path.startsWith("/magazine")) continue;
    assert.match(html.split("</header>")[0], /href="\/"[^>]*>.*?Home<\/a>/, path);
    assert.match(html.split("<footer")[1], /href="\/">Home<\/a>/, path);
    if (!path.startsWith("/magazine/") || path.startsWith("/magazine/topic/")) continue;
    const offer = html.split('<aside class="offer-box"')[1]?.split("</aside>")[0];
    assert.ok(offer, path);
    for (const phrase of ["$1M", "ELYTS", "10×", "return on ad spend", "25%", "customer messaging", "/#allure-video", "/#elyts", "/klim-yadrintsev#elyts-messaging"]) {
      assert.ok(offer.includes(phrase), path + " missing " + phrase);
    }
    assert.doesNotMatch(offer, /12,438|site visits|in five months/, path);
  }
});

test("every story sells the service and names its author", async () => {
  const stories = (await pages()).filter(({ path }) => /^\/magazine\/(?!topic)./.test(path));
  assert.ok(stories.length >= 7);
  for (const { path, html } of stories) {
    const booking = "https://calendly.com/klimyadrintsev/meeting?utm_source=klimy.co&amp;utm_campaign=" + path.split("/").pop();
    assert.equal(html.split(booking + '"').length - 1, 2, path + " needs a mid-story and a closing booking link that names the page");
    assert.ok(html.includes('href="https://ig.me/m/klimyadrintsev"') && html.includes('href="/apply"'), path);
    assert.ok(html.includes('class="offer-box"') && html.includes('class="plug"'), path);
    assert.ok(html.includes('"@type":"BlogPosting"') && html.includes("/klim-yadrintsev#person"), path);
    const image = html.match(/property="og:image" content="https:\/\/www\.klimy\.co([^"]+)"/)?.[1];
    assert.ok((await fetch(origin + image)).ok, path + " og:image");
  }
});

test("a story about a video plays it on request, shows its words and describes it to Google", async () => {
  const stories = (await pages()).filter(({ html }) => html.includes('<aside class="video"'));
  assert.ok(stories.length >= 5, "video stories");
  for (const { path, html } of stories) {
    const id = html.match(/youtube\.com\/shorts\/([\w-]{11})/)?.[1];
    assert.ok(id, path + " links to the video");
    assert.ok(!html.includes("<iframe"), path + " loads nothing from YouTube before play");
    assert.match(html, /<details[^>]*>.*?<summary>/s, path + " transcript");
    const graph = Array.from(html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)).flatMap(([, json]) => JSON.parse(json)["@graph"] ?? []);
    const video = graph.find((node) => node["@type"] === "VideoObject");
    assert.ok(video?.embedUrl.endsWith(id) && video.transcript && video.uploadDate, path + " VideoObject");
    const poster = await fetch(origin + new URL(video.thumbnailUrl).pathname);
    assert.equal(poster.status, 200, path + " poster");
  }
});

test("the contact page offers a call and a message", async () => {
  for (const path of ["/apply", "/apply?start=1"]) {
    const page = (await (await fetch(origin + path)).text()).split("<script>self.__next_f")[0];
    assert.ok(page.includes('$1M annual ad budget') && page.includes('ELYTS'), path);
    assert.ok(page.includes('href="https://calendly.com/klimyadrintsev/meeting?'), path);
    assert.ok(page.includes('href="https://ig.me/m/klimyadrintsev"'), path);
    assert.doesNotMatch(page, /<form|mailto:"/, path);
  }
});

test("only the daily job can call the IndexNow route, and tests never send anything", async () => {
  assert.equal((await fetch(origin + "/api/indexnow")).status, 404);
  const answer = await fetch(origin + "/api/indexnow", { headers: { "User-Agent": "vercel-cron/1.0" } });
  assert.equal((await answer.json()).sent, false);
});
