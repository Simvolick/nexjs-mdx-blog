import { articlePath, articles } from "@/content/articles";
import { AUTHOR, MAGAZINE, SITE } from "@/content/site";

export const dynamic = "force-static";

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

export function GET() {
  const items = articles.map((article) => `<item>
<title>${escape(article.title)}</title>
<link>${SITE}${articlePath(article.slug)}</link>
<guid>${SITE}${articlePath(article.slug)}</guid>
<pubDate>${new Date(`${article.published}T08:00:00Z`).toUTCString()}</pubDate>
<dc:creator>${escape(AUTHOR)}</dc:creator>
<description>${escape(article.dek)}</description>
</item>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${escape(MAGAZINE)}</title>
<link>${SITE}/magazine</link>
<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
<description>Facebook ads, CRM and retail, written by ${escape(AUTHOR)}.</description>
<language>en</language>
${items}
</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
