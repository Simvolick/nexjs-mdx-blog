import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/cards";
import { articles, articlePath } from "@/content/articles";
import { CALL, jsonLd, MAGAZINE, publisher, SITE } from "@/content/site";

const title = "Klimy Magazine: Facebook Ads for Small Business Owners";
const description = "Articles on Facebook ads, Instagram ads and CRM for small business owners, by Klim Yadrintsev, who managed a $1M annual ad budget at his own company.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/magazine", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { type: "website", title, description, url: "/magazine", siteName: MAGAZINE, images: articles[0]?.hero.src },
};

export default function Magazine() {
  const [first, ...rest] = articles;
  return (
    <div className="front">
      <h1>{title}</h1>
      {first && <Card article={first} lead />}
      <aside className="service">
        <p><strong>I run Meta ads for owners of small businesses.</strong> I managed a $1M annual ad budget at ELYTS, the fashion retailer I founded. On our call we’ll work out which customers to reach first.</p>
        <Link href="/apply">{CALL}</Link>
      </aside>
      <div className="grid">{rest.map((article) => <Card key={article.slug} article={article} />)}</div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        "@type": "Blog", "@id": `${SITE}/magazine#blog`, name: MAGAZINE, url: `${SITE}/magazine`, description, publisher,
        blogPost: articles.map((article) => ({ "@type": "BlogPosting", headline: article.title, url: SITE + articlePath(article.slug) })),
      }) }} />
    </div>
  );
}
