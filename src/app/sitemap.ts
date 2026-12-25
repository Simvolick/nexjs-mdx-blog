import type { MetadataRoute } from "next";
import { articlePath, articles, inTopic, TOPICS, type Topic } from "@/content/articles";
import { AUTHOR_PATH, SITE } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/facebook-ads-agency", "/proposal", "/magazine", AUTHOR_PATH, "/privacy"].map((path) => ({ url: SITE + path })),
    ...(Object.keys(TOPICS) as Topic[])
      .filter((topic) => inTopic(topic).length > 0)
      .map((topic) => ({ url: `${SITE}/magazine/topic/${topic}` })),
    ...articles.map((article) => ({
      url: SITE + articlePath(article.slug),
      lastModified: article.updated ?? article.published,
      images: [SITE + article.hero.src],
    })),
  ];
}
