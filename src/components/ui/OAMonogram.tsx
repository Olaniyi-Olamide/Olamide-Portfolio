interface OAMonogramProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/** Simple, geometric OA monogram aligned with the warm cream-and-chocolate identity */
export function OAMonogram({ size = 'md', className = '' }: OAMonogramProps) {
  const dimensions =
    size === 'sm'
      ? 'h-9 w-9 text-[13px]'
      : size === 'lg'
        ? 'h-24 w-24 sm:h-28 sm:w-28 text-[2.25rem] sm:text-[2.75rem]'
        : 'h-10 w-10 text-[15px]';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#D8C7B3] bg-[#FFFFFF] font-[family-name:var(--font-heading)] font-bold tracking-[-0.06em] text-[#302016] select-none transition-colors duration-200 ${dimensions} ${className}`.trim()}
    >
      <span>O</span>
      <span className="text-[#795033]">A</span>
    </span>
  );
}
