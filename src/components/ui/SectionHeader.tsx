import type { ScriptPhrase } from '../../types/portfolio';
import { ScriptAccent } from './ScriptAccent';

interface SectionHeaderProps {
  scriptPhrase?: ScriptPhrase;
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: 'left' | 'center';
  headingId?: string;
  className?: string;
}

export function SectionHeader({
  scriptPhrase,
  eyebrow,
  heading,
  description,
  align = 'left',
  headingId,
  className = '',
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-2xl ${alignment} ${className}`.trim()}>
      {eyebrow ? (
        <p className="mb-2 text-xs font-medium tracking-[0.14em] uppercase text-[#665448]">
          {eyebrow}
        </p>
      ) : null}
      {scriptPhrase ? <ScriptAccent phrase={scriptPhrase} size="section" className="mb-1" /> : null}
      <h2
        id={headingId}
        className="text-[1.95rem] sm:text-[2.35rem] lg:text-[2.65rem] font-semibold tracking-[-0.025em] leading-[1.15] text-[#302016]"
      >
        {heading}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[60ch] text-[15px] sm:text-[16px] leading-[1.65] text-[#665448]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
