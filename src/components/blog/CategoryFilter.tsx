'use client';

import type { BlogCategory } from '../../types/blog';

interface CategoryFilterProps {
  categories: BlogCategory[];
  activeCategories: BlogCategory[]; // categories that have at least one article
  selected: BlogCategory | null;
  onChange: (category: BlogCategory | null) => void;
}

export function CategoryFilter({
  categories,
  activeCategories,
  selected,
  onChange,
}: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter articles by category"
      className="flex flex-wrap items-center gap-2"
    >
      <button
        type="button"
        onClick={() => onChange(null)}
        aria-pressed={selected === null}
        className={`inline-flex min-h-[34px] items-center rounded-full border px-4 py-1 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
          selected === null
            ? 'border-[#795033] bg-[#795033] text-white'
            : 'border-[#E5D7C6] bg-[#FFFFFF]/60 text-[#665448] hover:border-[#C4A882] hover:text-[#302016]'
        }`}
      >
        All
      </button>

      {categories.map((category) => {
        const hasArticles = activeCategories.includes(category);
        const isSelected = selected === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => hasArticles && onChange(category)}
            aria-pressed={isSelected}
            disabled={!hasArticles}
            title={!hasArticles ? `No articles in ${category} yet` : undefined}
            className={`inline-flex min-h-[34px] items-center rounded-full border px-4 py-1 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
              isSelected
                ? 'border-[#795033] bg-[#795033] text-white'
                : hasArticles
                  ? 'border-[#E5D7C6] bg-[#FFFFFF]/60 text-[#665448] hover:border-[#C4A882] hover:text-[#302016]'
                  : 'border-[#E5D7C6]/50 bg-transparent text-[#B58A62]/60 cursor-not-allowed'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
