'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';
import { getFeaturedArticle, getPublishedArticles } from '../data/blog';
import { formatDate } from '../lib/blogUtils';
import { fadeUpVariant, staggerContainerVariant, VIEWPORT_ONCE } from '../lib/motion';
import { ScriptAccent } from './ui/ScriptAccent';

// Computed once at module level — this component is used inside a client tree
// so we pull data directly from the in-memory registry.
const featured = getFeaturedArticle();
const preview = getPublishedArticles().slice(0, 2);

export function BlogPreview() {
  if (preview.length === 0) return null;

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="border-y border-[#E5D7C6] bg-[#EFE5D7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        {/* Header row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariant}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="mb-2 text-[12.5px] font-semibold tracking-[0.18em] uppercase text-[#665448]">
              Writing
            </p>
            <ScriptAccent phrase="Things I think about." size="section" className="mb-1" />
            <h2
              id="writing-heading"
              className="mt-2 text-[2.05rem] sm:text-[2.45rem] lg:text-[2.75rem] font-semibold leading-[1.15] tracking-[-0.025em] text-[#302016]"
            >
              A few things I&apos;ve written.
            </h2>
            <p className="mt-4 max-w-[52ch] text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#665448]">
              Thoughts, experiences and the occasional reflection — things I wanted
              to put into words.
            </p>
          </div>

          {/* Desktop CTA — sits at the bottom of the header column */}
          <Link
            href="/blog"
            className="hidden shrink-0 sm:inline-flex items-center gap-2 text-[14px] font-medium text-[#795033] transition-colors duration-200 hover:text-[#623f27] group"
            aria-label="View all writing"
          >
            View all writing
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        {/* Article cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariant}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {preview.map((article) => {
            const isFeatured = article.slug === featured?.slug;
            return (
              <motion.article key={article.slug} variants={fadeUpVariant}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-[#E5D7C6] bg-[#FFFFFF]/55 p-6 sm:p-7 transition-all duration-300 hover:border-[#C4A882] hover:bg-[#FFFFFF]/85 hover:shadow-[0_2px_18px_rgba(121,80,51,0.07)] focus-visible:outline-2 focus-visible:outline-[#795033] focus-visible:outline-offset-2"
                >
                  {/* Category + featured badge */}
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="inline-flex rounded-full bg-[#EFE5D7] px-2.5 py-0.5 text-[11.5px] font-semibold tracking-[0.07em] uppercase text-[#665448]">
                      {article.category}
                    </span>
                    {isFeatured ? (
                      <span className="inline-flex rounded-full bg-[#795033]/10 px-2.5 py-0.5 text-[11.5px] font-semibold tracking-[0.07em] uppercase text-[#795033]">
                        Latest
                      </span>
                    ) : null}
                  </div>

                  {/* Title */}
                  <h3 className="text-[1.15rem] sm:text-[1.25rem] font-semibold leading-[1.28] tracking-[-0.018em] text-[#302016] group-hover:text-[#795033] transition-colors duration-200 flex-1">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#665448] line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Meta footer */}
                  <div className="mt-5 pt-4 border-t border-[#E5D7C6] flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-4 text-[12.5px] text-[#B58A62]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                        <time dateTime={article.publishedAt}>
                          {formatDate(article.publishedAt)}
                        </time>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                        {article.readingTime}
                      </span>
                    </div>

                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#B58A62] group-hover:text-[#795033] group-hover:translate-x-0.5 transition-all duration-200"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Mobile CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariant}
          className="mt-8 sm:hidden"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-md border border-[#E5D7C6] bg-transparent px-5 py-2.5 text-[14px] font-medium text-[#302016] transition-all duration-200 hover:border-[#795033] hover:text-[#795033]"
          >
            View all writing
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
