import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SpotifyNowPlaying } from './SpotifyNowPlaying';
import { OAMonogram } from './ui/OAMonogram';
import { SocialIcon } from './ui/SocialIcon';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5D7C6] bg-[#EFE5D7] py-12 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">

        {/* Spotify Now Playing */}
        <div className="mb-10 max-w-sm">
          <SpotifyNowPlaying />
        </div>

        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-start gap-4 sm:items-center">
            <a
              href="#home"
              aria-label={`${PROFILE.fullName} — Back to top`}
              className="shrink-0"
            >
              <OAMonogram size="sm" />
            </a>
            <div>
              <p className="font-[family-name:var(--font-heading)] text-[15.5px] font-semibold text-[#302016]">
                {PROFILE.fullName}
              </p>
              <p className="mt-0.5 text-[14px] text-[#665448]">
                {PROFILE.footerDescriptor}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {SOCIAL_LINKS.map((link) =>
              link.url ? (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.id === 'email' ? undefined : '_blank'}
                  rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={link.label}
                  className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C7B3] bg-[#F8F3EA] text-[#302016] transition-colors duration-200 hover:border-[#795033] hover:text-[#795033]"
                >
                  <SocialIcon id={link.id} className="h-4 w-4" />
                </a>
              ) : (
                <span
                  key={link.id}
                  title={link.statusNote}
                  aria-label={`${link.label} (${link.statusNote})`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D7C6] bg-[#F8F3EA]/60 text-[#B58A62]"
                >
                  <SocialIcon id={link.id} className="h-4 w-4" />
                </span>
              )
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#DECDB8] pt-6 text-[13.5px] text-[#665448] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
