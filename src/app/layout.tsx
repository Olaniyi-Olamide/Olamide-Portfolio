import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Olaniyi Olamide | Frontend Developer',
  description:
    'Frontend Developer and Computer Science student at the University of Ilorin crafting responsive, clean, and user-friendly web interfaces.',
  authors: [{ name: 'Olaniyi Olamide' }],
  openGraph: {
    type: 'website',
    siteName: 'Olaniyi Olamide',
    title: 'Olaniyi Olamide | Frontend Developer',
    description:
      'Frontend Developer and Computer Science student at the University of Ilorin crafting responsive, clean, and user-friendly web interfaces.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Olaniyi Olamide | Frontend Developer',
    description:
      'Frontend Developer and Computer Science student at the University of Ilorin crafting responsive, clean, and user-friendly web interfaces.',
  },
};

export const viewport: Viewport = {
  themeColor: '#F8F3EA',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Allura&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23F8F3EA' stroke='%23E5D7C6' stroke-width='3'/%3E%3Ctext x='32' y='41' text-anchor='middle' font-family='Plus Jakarta Sans, system-ui, sans-serif' font-size='26' font-weight='700' letter-spacing='-1' fill='%23795033'%3EOA%3C/text%3E%3C/svg%3E"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Olaniyi Olamide',
              jobTitle: 'Frontend Developer',
              email: 'mailto:olamideolaniyi616@gmail.com',
              affiliation: {
                '@type': 'CollegeOrUniversity',
                name: 'University of Ilorin',
              },
              knowsAbout: [
                'Frontend Development',
                'HTML',
                'CSS',
                'JavaScript',
                'TypeScript',
                'React',
                'Next.js',
                'Tailwind CSS',
                'Chakra UI',
                'shadcn/ui',
                'TanStack Query',
                'Supabase',
              ],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
