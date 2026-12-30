import type { Article, ArticleMeta, BlogCategory } from '../types/blog';
import { article2026Review } from '../content/blog/2026-learning-unlearning-and-becoming';

/**
 * Central blog registry.
 *
 * To publish a new article:
 *   1. Create `src/content/blog/<slug>.tsx`
 *   2. Export an `Article` object with `published: true`
 *   3. Import it here and add it to `ALL_ARTICLES`
 *
 * Unpublished articles (published: false) are excluded from all public surfaces.
 */
const ALL_ARTICLES: Article[] = [
  article2026Review,
];

/** Returns only published articles, sorted newest-first */
export function getPublishedArticles(): ArticleMeta[] {
  return ALL_ARTICLES.filter((a) => a.published)
    .map(({ content: _content, ...meta }) => meta)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

/** Returns the featured article meta, or the most recent published article */
export function getFeaturedArticle(): ArticleMeta | null {
  const published = getPublishedArticles();
  return published.find((a) => a.featured) ?? published[0] ?? null;
}

/** Returns all published articles except the featured one */
export function getListingArticles(): ArticleMeta[] {
  const featured = getFeaturedArticle();
  const published = getPublishedArticles();
  if (!featured) return published;
  return published.filter((a) => a.slug !== featured.slug);
}

/** Returns a full Article (including content) by slug — only if published */
export function getArticleBySlug(slug: string): Article | null {
  const article = ALL_ARTICLES.find((a) => a.slug === slug);
  if (!article || !article.published) return null;
  return article;
}

/** Returns adjacent published articles for prev/next navigation */
export function getAdjacentArticles(
  slug: string
): { prev: ArticleMeta | null; next: ArticleMeta | null } {
  const published = getPublishedArticles();
  const index = published.findIndex((a) => a.slug === slug);
  return {
    prev: index > 0 ? published[index - 1] : null,
    next: index < published.length - 1 ? published[index + 1] : null,
  };
}

/** Returns up to 3 related articles (same category, excluding current) */
export function getRelatedArticles(slug: string, category: BlogCategory): ArticleMeta[] {
  return getPublishedArticles()
    .filter((a) => a.slug !== slug && a.category === category)
    .slice(0, 3);
}

/** Returns all unique categories that have at least one published article */
export function getActiveCategories(): BlogCategory[] {
  const published = getPublishedArticles();
  const unique = new Set(published.map((a) => a.category));
  return Array.from(unique) as BlogCategory[];
}

export const ALL_CATEGORIES: BlogCategory[] = [
  'Personal',
  'Reflections',
  'Career',
  'Technology',
  'Learning',
  'Life',
];
