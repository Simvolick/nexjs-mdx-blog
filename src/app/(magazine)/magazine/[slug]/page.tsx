import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Card } from "@/components/cards";
import { Offer, Plug, Video } from "@/components/story-blocks";
import { articlePath, articles, findArticle, longDate, TOPICS } from "@/content/articles";
import { videoSchema } from "@/content/videos";
import { AUTHOR, AUTHOR_PATH, jsonLd, MAGAZINE, person, publisher, SITE } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) return {};
  const url = articlePath(article.slug);
  const image = { url: article.hero.src, width: 1600, height: 900, alt: article.hero.alt };
  return {
    title: article.seoTitle,
    description: article.description,
    authors: [{ name: AUTHOR, url: SITE + AUTHOR_PATH }],
    alternates: { canonical: url },
    openGraph: {
      type: "article", title: article.title, description: article.dek, url, siteName: MAGAZINE, images: [image],
      publishedTime: article.published, modifiedTime: article.updated, authors: [SITE + AUTHOR_PATH],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.dek, images: [image] },
  };
}

export default async function Story({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article) notFound();
  const { default: Body } = await import(`@/content/articles/${article.slug}.mdx`);
  const url = SITE + articlePath(article.slug);
  const topic = TOPICS[article.topic];

  return (
    <article>
      <div className="story-head">
        <span className="kicker"><Link href={`/magazine/topic/${article.topic}`}>{topic.name}</Link></span>
        <h1>{article.title}</h1>
        <p className="dek">{article.dek}</p>
        <div className="signed">
          <Image unoptimized src="/klim-yadrintsev.jpg" width={44} height={44} alt="" />
          <div>
            By <Link href={AUTHOR_PATH}>{AUTHOR}</Link><br />
            <time dateTime={article.published}>{longDate(article.published)}</time>
            {article.updated && <>, updated <time dateTime={article.updated}>{longDate(article.updated)}</time></>}
            , {article.minutes} minute read
          </div>
        </div>
      </div>
      <figure className="hero">
        <Image src={article.hero.src} alt={article.hero.alt} width={1600} height={900} preload sizes="(max-width: 1120px) 100vw, 1080px" />
        <figcaption>{article.hero.credit}</figcaption>
      </figure>
      <div className="prose">
        <Body components={{
          Plug: ({ children }: { children: ReactNode }) => <Plug page={article.slug}>{children}</Plug>,
          Video: ({ children }: { children?: ReactNode }) => article.video && <Video id={article.video}>{children}</Video>,
        }} />
        <Offer page={article.slug} {...article.offer} />
      </div>
      <aside className="author-box">
        <Image unoptimized src="/klim-yadrintsev.jpg" width={72} height={72} alt="" />
        <p><Link href={AUTHOR_PATH}>{AUTHOR}</Link> founded the fashion retailer ELYTS, ran it for eight years and managed a $1M annual ad budget there. He now runs Facebook and Instagram ads for owners of small businesses.</p>
      </aside>
      <section className="more">
        <h2>Read next</h2>
        <div className="grid">
          {article.related.map(findArticle).filter((item) => item !== undefined).map((item) => <Card key={item.slug} article={item} />)}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@graph": [
        {
          "@type": "BlogPosting", "@id": `${url}#article`, mainEntityOfPage: url,
          headline: article.title, description: article.description, image: [SITE + article.hero.src],
          datePublished: article.published, dateModified: article.updated ?? article.published,
          author: person, publisher, articleSection: topic.name, inLanguage: "en",
          isPartOf: { "@id": `${SITE}/magazine#blog` },
          ...(article.video && { video: { "@id": `${url}#video` } }),
        },
        ...(article.video ? [videoSchema(article.video, url)] : []),
        {
          "@type": "BreadcrumbList", itemListElement: [
            [MAGAZINE, `${SITE}/magazine`], [topic.name, `${SITE}/magazine/topic/${article.topic}`], [article.title, url],
          ].map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item })),
        },
      ] }) }} />
    </article>
  );
}
