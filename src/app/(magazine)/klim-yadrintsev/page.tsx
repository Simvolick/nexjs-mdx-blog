import type { Metadata } from "next";
import { Card } from "@/components/cards";
import { articles } from "@/content/articles";
import { AUTHOR, AUTHOR_PATH, jsonLd, person } from "@/content/site";

const title = "Klim Yadrintsev: Founder and Meta Ads Consultant";
const description = "Klim Yadrintsev founded ELYTS, managed a $1M annual ad budget and now runs Facebook and Instagram ads for small businesses.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: AUTHOR_PATH },
  openGraph: { type: "profile", title, description, url: AUTHOR_PATH, images: "/klim.webp" },
};

export default function AuthorPage() {
  return (
    <>
      <div className="section-head">
        <h1>{AUTHOR}</h1>
        <p>I founded ELYTS, a fashion retailer, in 2015 and ran it until 2023. We managed a $1M annual ad budget, and ads cost about 5% of revenue. From 2022 to 2025 I also led Querion.ai, which builds search for online stores.</p>
        <p>Today I run Facebook and Instagram ads for owners who would rather not do it themselves. I write about it here, including the ads that lost me money.</p>
        <h2 style={{ marginTop: 36, fontSize: 26 }}>How I write</h2>
        <p>When I use numbers from my own campaigns I say they’re mine and give the dates. If a figure comes from someone else I link to where I found it. I also sell ad management, so every article has an advert for that in it. If I find a mistake I’ll correct it and put the date of the change on the article.</p>
      </div>
      <div className="grid">{articles.map((article) => <Card key={article.slug} article={article} />)}</div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@type": "ProfilePage", mainEntity: person }) }} />
    </>
  );
}
