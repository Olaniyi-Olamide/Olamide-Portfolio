import { Github, Linkedin, Mail } from 'lucide-react';
import type { SocialLink } from '../../types/portfolio';

interface SocialIconProps {
  id: SocialLink['id'];
  className?: string;
}

export function SocialIcon({ id, className = 'h-4 w-4' }: SocialIconProps) {
  switch (id) {
    case 'email':
      return <Mail className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'github':
      return <Github className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'x':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M4 4l16 16" />
          <path d="M20 4L4 20" />
        </svg>
      );
  }
}
