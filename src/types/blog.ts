import type { ReactNode } from 'react';

export type BlogCategory =
  | 'Personal'
  | 'Reflections'
  | 'Career'
  | 'Technology'
  | 'Learning'
  | 'Life';

export interface ArticleMeta {
  /** URL-safe unique identifier — matches the filename */
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string; // ISO date string, e.g. "2026-12-30"
  updatedAt?: string;
  category: BlogCategory;
  tags?: string[];
  coverImage?: string;
  /** Calculated or manually set, e.g. "8 min read" */
  readingTime: string;
  /** Marks this article as the featured/highlighted post on the listing */
  featured?: boolean;
  /** Only published articles appear publicly */
  published: boolean;
}

export interface Article extends ArticleMeta {
  /** Renders the full article body as a React node */
  content: () => ReactNode;
}
