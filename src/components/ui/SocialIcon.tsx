import { Github, Linkedin, Mail } from 'lucide-react';
import type { SocialLink } from '../../types/portfolio';

interface SocialIconProps {
  id: SocialLink['id'];
  className?: string;
}

export function SocialIcon({ id, className = 'h-4 w-4' }: SocialIconProps) {
  const iconClassName = `${className} transition-transform duration-200 motion-safe:group-hover:scale-110`;

  switch (id) {
    case 'email':
      return <Mail className={iconClassName} strokeWidth={1.75} aria-hidden="true" />;
    case 'github':
      return <Github className={iconClassName} strokeWidth={1.75} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={iconClassName} strokeWidth={1.75} aria-hidden="true" />;
    case 'x':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconClassName}
          aria-hidden="true"
        >
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.83L0 1.154h7.594l5.243 6.932zm-1.29 19.49h2.039L6.486 3.24H4.298z" />
        </svg>
      );
  }
}
