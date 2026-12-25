import type { ScriptPhrase } from '../../types/portfolio';

interface ScriptAccentProps {
  phrase: ScriptPhrase;
  size?: 'hero' | 'section' | 'contact';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ScriptAccentProps['size']>, string> = {
  hero: 'text-[2.35rem] sm:text-[2.85rem] lg:text-[3.35rem]',
  section: 'text-[2.15rem] sm:text-[2.55rem] lg:text-[2.85rem]',
  contact: 'text-[2.5rem] sm:text-[3.25rem] lg:text-[4rem]',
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
