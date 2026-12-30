import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getPublishedArticles, getAdjacentArticles, getRelatedArticles } from '../../../data/blog';
import { ArticlePageShell } from './ArticlePageShell';
import { ArticleBody } from '../../../components/blog/ArticleBody';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getPublishedArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: 'Article not found \u2014 Olaniyi Olamide' };
  }

  const publishedTime = new Date(`${article.publishedAt}T00:00:00`).toISOString();
  const modifiedTime = article.updatedAt
    ? new Date(`${article.updatedAt}T00:00:00`).toISOString()
    : publishedTime;

  return {
    title: `${article.title} \u2014 Olaniyi Olamide`,
    description: article.excerpt,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      publishedTime,
      modifiedTime,
      authors: ['Olaniyi Olamide'],
      tags: article.tags,
      ...(article.coverImage ? { images: [{ url: article.coverImage }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      ...(article.coverImage ? { images: [article.coverImage] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { prev, next } = getAdjacentArticles(slug);
  const related = getRelatedArticles(slug, article.category);

  // Serialisable subset passed to the client shell
  const meta = {
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    category: article.category,
    tags: article.tags,
    readingTime: article.readingTime,
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Person',
      name: 'Olaniyi Olamide',
    },
    datePublished: new Date(`${article.publishedAt}T00:00:00`).toISOString(),
    ...(article.updatedAt
      ? { dateModified: new Date(`${article.updatedAt}T00:00:00`).toISOString() }
      : {}),
    keywords: article.tags?.join(', '),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ArticlePageShell handles navbar, header, footer, prev/next, related.
          The article body is rendered here (server) and slotted in as children. */}
      <ArticlePageShell meta={meta} prev={prev} next={next} related={related}>
        <ArticleBody>
          {article.content()}
        </ArticleBody>
      </ArticlePageShell>
    </>
  );
}
