import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import Link from 'next/link';
import type { ArticleMeta } from '../../types/blog';
import { formatDate } from '../../lib/blogUtils';

interface FeaturedArticleProps {
  article: ArticleMeta;
}

export function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <article aria-labelledby="featured-article-title">
      <Link
        href={`/blog/${article.slug}`}
        className="group block rounded-2xl border border-[#E5D7C6] bg-[#FFFFFF]/60 p-7 sm:p-9 transition-all duration-300 hover:border-[#C4A882] hover:bg-[#FFFFFF]/90 hover:shadow-[0_4px_24px_rgba(121,80,51,0.07)] focus-visible:outline-2 focus-visible:outline-[#795033] focus-visible:outline-offset-3"
      >
        {/* Top meta row */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#795033]/10 px-3 py-1 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#795033]">
            <Tag className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            {article.category}
          </span>
          <span className="text-[12.5px] font-medium tracking-[0.1em] uppercase text-[#B58A62]">
            Featured
          </span>
        </div>

        {/* Title */}
        <h2
          id="featured-article-title"
          className="text-[1.65rem] sm:text-[2rem] lg:text-[2.3rem] font-semibold leading-[1.18] tracking-[-0.025em] text-[#302016] group-hover:text-[#795033] transition-colors duration-200 max-w-[22ch]"
        >
          {article.title}
        </h2>

        {/* Excerpt */}
        <p className="mt-4 max-w-[65ch] text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#665448]">
          {article.excerpt}
        </p>

        {/* Bottom meta row */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5 text-[13.5px] text-[#665448]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#B58A62]" strokeWidth={1.75} aria-hidden="true" />
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#B58A62]" strokeWidth={1.75} aria-hidden="true" />
              {article.readingTime}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#795033] group-hover:gap-2.5 transition-all duration-200">
            Read article
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
