/** Paths of the articles published or updated today or yesterday (UTC), with the pages that list them. */
export function recentPages(articles, now = new Date()) {
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const recent = articles.filter((article) => (article.updated ?? article.published) >= yesterday);
  if (!recent.length) return [];
  const topics = new Set(recent.flatMap((article) => [article.topic, ...(article.also ?? [])]));
  return [
    ...recent.map((article) => `/magazine/${article.slug}`),
    "/magazine",
    ...[...topics].map((topic) => `/magazine/topic/${topic}`),
  ];
}
