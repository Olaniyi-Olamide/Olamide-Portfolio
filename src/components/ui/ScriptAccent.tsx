import type { ScriptPhrase } from '../../types/portfolio';

interface ScriptAccentProps {
  phrase: ScriptPhrase;
  size?: 'hero' | 'section' | 'contact';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ScriptAccentProps['size']>, string> = {
  hero: 'text-[2.525rem] sm:text-[3.025rem] lg:text-[3.525rem]',
  section: 'text-[2.325rem] sm:text-[2.725rem] lg:text-[3.025rem]',
  contact: 'text-[2.675rem] sm:text-[3.425rem] lg:text-[4.225rem]',
};

/**
 * Dedicated expressive cursive accent component.
 * Renders strictly one of the 5 curated Allura phrases in chocolate accent (#795033).
 */
export function ScriptAccent({ phrase, size = 'section', className = '' }: ScriptAccentProps) {
  return (
    <span
      className={`font-script-accent block select-text ${SIZE_CLASSES[size]} ${className}`.trim()}
    >
      {phrase}
    </span>
  );
}
