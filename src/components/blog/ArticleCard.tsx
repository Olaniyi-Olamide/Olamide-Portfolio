import { ArrowRight, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';
import type { ArticleMeta } from '../../types/blog';
import { formatDate } from '../../lib/blogUtils';

interface ArticleCardProps {
  article: ArticleMeta;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article>
      <Link
        href={`/blog/${article.slug}`}
        className="group flex flex-col h-full rounded-xl border border-[#E5D7C6] bg-[#FFFFFF]/50 p-6 transition-all duration-300 hover:border-[#C4A882] hover:bg-[#FFFFFF]/80 hover:shadow-[0_2px_16px_rgba(121,80,51,0.06)] focus-visible:outline-2 focus-visible:outline-[#795033] focus-visible:outline-offset-3"
      >
        {/* Category tag */}
        <span className="inline-flex self-start rounded-full bg-[#EFE5D7] px-2.5 py-0.5 text-[11.5px] font-semibold tracking-[0.07em] uppercase text-[#665448] mb-4">
          {article.category}
        </span>

        {/* Title */}
        <h3 className="text-[1.1rem] sm:text-[1.2rem] font-semibold leading-[1.3] tracking-[-0.015em] text-[#302016] group-hover:text-[#795033] transition-colors duration-200 flex-1">
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#665448] line-clamp-3">
          {article.excerpt}
        </p>

        {/* Meta */}
        <div className="mt-5 pt-4 border-t border-[#EFE5D7] flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-[12.5px] text-[#B58A62]">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
              {article.readingTime}
            </span>
          </div>

          <ArrowRight
            className="h-4 w-4 text-[#B58A62] group-hover:text-[#795033] group-hover:translate-x-0.5 transition-all duration-200 shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>
      </Link>
    </article>
  );
}
