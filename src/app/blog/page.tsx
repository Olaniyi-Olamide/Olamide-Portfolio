import type { Metadata } from 'next';
import { BlogLandingClient } from './BlogLandingClient';
import {
  getPublishedArticles,
  getFeaturedArticle,
  getListingArticles,
  getActiveCategories,
  ALL_CATEGORIES,
} from '../../data/blog';

export const metadata: Metadata = {
  title: "Blog \u2014 Olaniyi Olamide",
  description:
    "A little corner of the internet where I share thoughts, experiences, things I've learned and the occasional random observation.",
  openGraph: {
    type: "website",
    title: "Blog \u2014 Olaniyi Olamide",
    description:
      "Thoughts, experiences, things I've learned and the occasional random observation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog \u2014 Olaniyi Olamide",
    description:
      "Thoughts, experiences, things I've learned and the occasional random observation.",
  },
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const featured = getFeaturedArticle();
  const listing = getListingArticles();
  const activeCategories = getActiveCategories();

  return (
    <BlogLandingClient
      featured={featured}
      listing={listing}
      activeCategories={activeCategories}
      allCategories={ALL_CATEGORIES}
    />
  );
}
