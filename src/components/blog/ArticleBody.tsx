import type { ReactNode } from 'react';

interface ArticleBodyProps {
  children: ReactNode;
}

/**
 * Renders article content with editorial prose styling.
 * The article content components (h2, p, blockquote, etc.) are styled
 * via Tailwind classes on the wrapper using the `prose-` strategy without
 * requiring @tailwindcss/typography — keeping dependencies minimal.
 */
export function ArticleBody({ children }: ArticleBodyProps) {
  return (
    <div className="article-prose">
      {children}
    </div>
  );
}
