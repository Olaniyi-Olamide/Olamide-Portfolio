'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BlogNavbar } from '../../components/blog/BlogNavbar';
import { BlogFooter } from '../../components/blog/BlogFooter';
import { FeaturedArticle } from '../../components/blog/FeaturedArticle';
import { ArticleCard } from '../../components/blog/ArticleCard';
import { CategoryFilter } from '../../components/blog/CategoryFilter';
import { ScriptAccent } from '../../components/ui/ScriptAccent';
import { EASE_SETTLE, fadeUpVariant, staggerContainerVariant, VIEWPORT_ONCE } from '../../lib/motion';
import type { ArticleMeta, BlogCategory } from '../../types/blog';

interface BlogLandingClientProps {
  featured: ArticleMeta | null;
  listing: ArticleMeta[];
  activeCategories: BlogCategory[];
  allCategories: BlogCategory[];
}

export function BlogLandingClient({
  featured,
  listing,
  activeCategories,
  allCategories,
}: BlogLandingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | null>(null);

  const filteredListing = selectedCategory
    ? listing.filter((a) => a.category === selectedCategory)
    : listing;

  const filteredFeatured =
    featured &&
    (selectedCategory === null || featured.category === selectedCategory)
      ? featured
      : null;

  const hasAnyResults = filteredFeatured !== null || filteredListing.length > 0;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F3EA] text-[#302016]">
        <a
          href="#blog-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#795033] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>

        <BlogNavbar />

        <main id="blog-content">
          {/* ── Page introduction ─────────────────────────────────────── */}
          <section
            aria-labelledby="blog-intro-heading"
            className="border-b border-[#E5D7C6] bg-[#F8F3EA] px-6 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-16 lg:px-10 lg:pb-20 lg:pt-20"
          >
            <div className="mx-auto max-w-[1200px]">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_SETTLE }}
                className="text-[12.5px] font-semibold tracking-[0.18em] uppercase text-[#665448] mb-3"
              >
                Writing
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_SETTLE }}
              >
                <ScriptAccent phrase="Things I think about." size="section" className="mb-1" />
              </motion.div>

              <motion.h1
                id="blog-intro-heading"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_SETTLE }}
                className="mt-2 text-[2.1rem] sm:text-[2.6rem] lg:text-[3rem] font-semibold leading-[1.15] tracking-[-0.028em] text-[#302016] max-w-[22ch]"
              >
                Things I&apos;ve been thinking about.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15, ease: EASE_SETTLE }}
                className="mt-5 max-w-[58ch] text-[16px] sm:text-[17px] leading-[1.72] text-[#665448]"
              >
                A little corner of the internet where I share thoughts, experiences, things
                I&apos;ve learned and the occasional random observation. No particular schedule,
                no particular agenda — just writing.
              </motion.p>
            </div>
          </section>

          {/* ── Category filter + content ──────────────────────────── */}
          <section
            aria-label="Articles"
            className="px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
          >
            <div className="mx-auto max-w-[1200px]">

              {/* Category filter */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2, ease: EASE_SETTLE }}
                className="mb-10"
              >
                <CategoryFilter
                  categories={allCategories}
                  activeCategories={activeCategories}
                  selected={selectedCategory}
                  onChange={setSelectedCategory}
                />
              </motion.div>

              <AnimatePresence mode="wait">
                {!hasAnyResults ? (
                  /* Empty state */
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: EASE_SETTLE }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                    <span
                      className="font-script-accent text-[2.4rem] text-[#C4A882] mb-4 block"
                      aria-hidden="true"
                    >
                      Nothing here yet.
                    </span>
                    <p className="text-[15.5px] text-[#665448] max-w-[42ch] leading-[1.65]">
                      No articles in <strong className="font-medium text-[#302016]">{selectedCategory}</strong> yet.
                      More writing is on the way — check back soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(null)}
                      className="mt-6 inline-flex min-h-[40px] items-center rounded-md border border-[#E5D7C6] bg-transparent px-5 py-2 text-[14px] font-medium text-[#665448] transition-colors duration-200 hover:border-[#795033] hover:text-[#795033] cursor-pointer"
                    >
                      View all articles
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={selectedCategory ?? 'all'}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE_SETTLE }}
                  >
                    {/* Featured article */}
                    {filteredFeatured ? (
                      <motion.div
                        variants={fadeUpVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={VIEWPORT_ONCE}
                        className="mb-14"
                      >
                        <p className="mb-5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#B58A62]">
                          Latest
                        </p>
                        <FeaturedArticle article={filteredFeatured} />
                      </motion.div>
                    ) : null}

                    {/* Rest of articles */}
                    {filteredListing.length > 0 ? (
                      <>
                        {filteredFeatured && filteredListing.length > 0 ? (
                          <div className="mb-6 border-t border-[#E5D7C6] pt-12">
                            <p className="mb-6 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#B58A62]">
                              More articles
                            </p>
                          </div>
                        ) : null}

                        <motion.div
                          variants={staggerContainerVariant}
                          initial="hidden"
                          whileInView="visible"
                          viewport={VIEWPORT_ONCE}
                          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                        >
                          {filteredListing.map((article) => (
                            <motion.div key={article.slug} variants={fadeUpVariant}>
                              <ArticleCard article={article} />
                            </motion.div>
                          ))}
                        </motion.div>
                      </>
                    ) : null}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </main>

        <BlogFooter />
      </div>
    </MotionConfig>
  );
}
