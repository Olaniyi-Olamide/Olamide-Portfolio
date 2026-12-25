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
        <p className="mb-2 text-[12.5px] font-medium tracking-[0.14em] uppercase text-[#665448]">
          {eyebrow}
        </p>
      ) : null}
      {scriptPhrase ? <ScriptAccent phrase={scriptPhrase} size="section" className="mb-1" /> : null}
      <h2
        id={headingId}
        className="text-[2.05rem] sm:text-[2.45rem] lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.15] text-[#302016]"
      >
        {heading}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[60ch] text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#665448]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
