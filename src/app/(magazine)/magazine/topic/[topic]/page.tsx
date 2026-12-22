import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Card } from "@/components/cards";
import { inTopic, TOPICS, type Topic } from "@/content/articles";
import { MAGAZINE } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () =>
  (Object.keys(TOPICS) as Topic[]).filter((topic) => inTopic(topic).length > 0).map((topic) => ({ topic }));

type Props = { params: Promise<{ topic: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const section = TOPICS[topic as Topic];
  if (!section) return {};
  return {
    title: section.title,
    description: section.intro,
    alternates: { canonical: `/magazine/topic/${topic}` },
    openGraph: { type: "website", title: section.title, description: section.intro, url: `/magazine/topic/${topic}`, siteName: MAGAZINE, images: inTopic(topic as Topic)[0]?.hero.src },
  };
}

export default async function TopicPage({ params }: Props) {
  const { topic } = await params;
  const section = TOPICS[topic as Topic];
  if (!section) notFound();
  return (
    <>
      <div className="section-head"><h1>{section.title}</h1><p>{section.intro}</p></div>
      <div className="grid">{inTopic(topic as Topic).map((article) => <Card key={article.slug} article={article} />)}</div>
    </>
  );
}
