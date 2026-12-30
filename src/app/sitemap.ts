import type { MetadataRoute } from 'next';
import { getPublishedArticles } from '../data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://olamideolaniyi.dev';

  const articles = getPublishedArticles();

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(
      `${article.updatedAt ?? article.publishedAt}T00:00:00`
    ).toISOString(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...articleEntries,
  ];
}
