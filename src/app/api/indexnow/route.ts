import { articles } from "@/content/articles";
import { recentPages } from "@/content/recent-pages.mjs";
import { SITE } from "@/content/site";

/** Public by design: it matches the file in public/ that proves the site is ours. */
const KEY = "d7ddf84845c04607319504ae6dbceb5f";

/**
 * Tells Bing and the other IndexNow search engines about new and updated articles.
 * Vercel calls this once a day (vercel.json). Google doesn't use IndexNow.
 */
export async function GET(request: Request) {
  // Keeps stray visitors out. Someone who fakes this header can only resend our own recent pages.
  if (!request.headers.get("user-agent")?.startsWith("vercel-cron/")) return new Response(null, { status: 404 });

  const urls = recentPages(articles).map((path) => SITE + path);
  if (!urls.length || process.env.VERCEL_ENV !== "production") return Response.json({ sent: false, urls });

  const answer = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
  });
  // 200: received. 202: received, and the key file will be checked.
  if (!answer.ok) console.error("IndexNow refused the pages:", answer.status, await answer.text());
  return Response.json({ sent: answer.ok, status: answer.status, urls }, { status: answer.ok ? 200 : 502 });
}
