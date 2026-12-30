'use client';

import { motion, MotionConfig } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { ArticleMeta, BlogCategory } from '../../../types/blog';
import { BlogNavbar } from '../../../components/blog/BlogNavbar';
import { BlogFooter } from '../../../components/blog/BlogFooter';
import { ReadingProgress } from '../../../components/blog/ReadingProgress';
import { EASE_SETTLE, fadeUpVariant, staggerContainerVariant, VIEWPORT_ONCE } from '../../../lib/motion';
import { formatDate } from '../../../lib/blogUtils';

/** Serialisable subset of ArticleMeta safe to pass from Server → Client */
interface ArticleShellMeta {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  category: BlogCategory;
  tags?: string[];
  readingTime: string;
}

interface ArticlePageShellProps {
  meta: ArticleShellMeta;
  prev: ArticleMeta | null;
  next: ArticleMeta | null;
  related: ArticleMeta[];
  /** The rendered article body — passed as children from the Server Component */
  children: ReactNode;
}

export function ArticlePageShell({ meta, prev, next, related, children }: ArticlePageShellProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F3EA] text-[#302016]">
        <a
          href="#article-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#795033] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to article
        </a>

        <BlogNavbar />
        <ReadingProgress />

        <main id="article-content">
          {/* ── Article header ───────────────────────────────────────── */}
          <header className="border-b border-[#E5D7C6] bg-[#F8F3EA] px-6 pb-12 pt-12 sm:px-8 sm:pb-14 sm:pt-14 lg:px-10 lg:pb-16 lg:pt-16">
            <div className="mx-auto max-w-[760px]">
              {/* Back link */}
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: EASE_SETTLE }}
                className="mb-8"
              >
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#665448] hover:text-[#795033] transition-colors duration-200"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  All writing
                </Link>
              </motion.div>

              {/* Category */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05, ease: EASE_SETTLE }}
                className="flex flex-wrap items-center gap-3 mb-5"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#795033]/10 px-3 py-1 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#795033]">
                  <Tag className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                  {meta.category}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_SETTLE }}
                className="text-[2rem] sm:text-[2.5rem] lg:text-[2.9rem] font-bold leading-[1.15] tracking-[-0.03em] text-[#302016] mb-5"
              >
                {meta.title}
              </motion.h1>

              {/* Excerpt */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.11, ease: EASE_SETTLE }}
                className="text-[16.5px] sm:text-[18px] leading-[1.68] text-[#665448] mb-7 max-w-[60ch]"
              >
                {meta.excerpt}
              </motion.p>

              {/* Meta row */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_SETTLE }}
                className="flex flex-wrap items-center gap-5 text-[13.5px] text-[#665448] border-t border-[#E5D7C6] pt-6"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#B58A62]" strokeWidth={1.75} aria-hidden="true" />
                  <time dateTime={meta.publishedAt}>{formatDate(meta.publishedAt)}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#B58A62]" strokeWidth={1.75} aria-hidden="true" />
                  {meta.readingTime}
                </span>
                {meta.updatedAt && meta.updatedAt !== meta.publishedAt ? (
                  <span className="text-[#B58A62]">
                    Updated {formatDate(meta.updatedAt)}
                  </span>
                ) : null}
              </motion.div>
            </div>
          </header>

          {/* ── Article body (server-rendered, passed as children) ────── */}
          <section
            aria-label="Article content"
            className="px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
          >
            <div className="mx-auto max-w-[760px]">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE_SETTLE }}
              >
                {children}
              </motion.div>
            </div>
          </section>

          {/* ── Prev / Next navigation ────────────────────────────────── */}
          {(prev || next) ? (
            <nav
              aria-label="Article navigation"
              className="border-t border-[#E5D7C6] px-6 py-10 sm:px-8 lg:px-10"
            >
              <div className="mx-auto max-w-[760px]">
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
                  {next ? (
                    <Link
                      href={`/blog/${next.slug}`}
                      className="group flex flex-1 flex-col gap-1 rounded-xl border border-[#E5D7C6] bg-[#FFFFFF]/50 p-5 transition-all duration-200 hover:border-[#C4A882] hover:bg-[#FFFFFF]/80 max-w-[320px]"
                    >
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold tracking-[0.1em] uppercase text-[#B58A62]">
                        <ArrowLeft className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                        Older
                      </span>
                      <span className="text-[14px] font-medium text-[#302016] group-hover:text-[#795033] transition-colors duration-200 leading-[1.3] line-clamp-2">
                        {next.title}
                      </span>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {prev ? (
                    <Link
                      href={`/blog/${prev.slug}`}
                      className="group flex flex-1 flex-col items-end gap-1 rounded-xl border border-[#E5D7C6] bg-[#FFFFFF]/50 p-5 transition-all duration-200 hover:border-[#C4A882] hover:bg-[#FFFFFF]/80 max-w-[320px] self-end ml-auto text-right"
                    >
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold tracking-[0.1em] uppercase text-[#B58A62]">
                        Newer
                        <ArrowRight className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="text-[14px] font-medium text-[#302016] group-hover:text-[#795033] transition-colors duration-200 leading-[1.3] line-clamp-2">
                        {prev.title}
                      </span>
                    </Link>
                  ) : null}
                </div>
              </div>
            </nav>
          ) : null}

          {/* ── Related articles ─────────────────────────────────────── */}
          {related.length > 0 ? (
            <section
              aria-labelledby="related-heading"
              className="border-t border-[#E5D7C6] px-6 py-12 sm:px-8 lg:px-10"
            >
              <div className="mx-auto max-w-[760px]">
                <h2
                  id="related-heading"
                  className="mb-7 text-[1rem] font-semibold tracking-[-0.01em] text-[#302016]"
                >
                  More in {meta.category}
                </h2>
                <motion.div
                  variants={staggerContainerVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="flex flex-col gap-4"
                >
                  {related.map((rel) => (
                    <motion.div key={rel.slug} variants={fadeUpVariant}>
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="group flex items-start justify-between gap-4 rounded-lg border border-[#E5D7C6] bg-[#FFFFFF]/50 p-4 transition-all duration-200 hover:border-[#C4A882] hover:bg-[#FFFFFF]/80"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-[14.5px] font-medium text-[#302016] group-hover:text-[#795033] transition-colors duration-200 leading-[1.35] line-clamp-2">
                            {rel.title}
                          </p>
                          <p className="mt-1 text-[12.5px] text-[#B58A62]">
                            {formatDate(rel.publishedAt)} · {rel.readingTime}
                          </p>
                        </div>
                        <ArrowRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B58A62] group-hover:text-[#795033] group-hover:translate-x-0.5 transition-all duration-200"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </section>
          ) : null}

          {/* ── Back to blog CTA ──────────────────────────────────────── */}
          <div className="border-t border-[#E5D7C6] px-6 py-10 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-[760px] flex items-center justify-between gap-4 flex-wrap">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#665448] hover:text-[#795033] transition-colors duration-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                Back to all writing
              </Link>

              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#665448] hover:text-[#795033] transition-colors duration-200"
              >
                Back to portfolio
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </main>

        <BlogFooter />
      </div>
    </MotionConfig>
  );
}
