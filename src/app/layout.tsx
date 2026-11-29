import './globals.css';

import type { Metadata } from 'next';
import { Architects_Daughter, Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from 'next/font/google';

import { MotionProvider } from '@/shared/motion/motion-provider';

const instrumentSans = Instrument_Sans({
  variable: '--font-instrument-sans',
  subsets: ['latin'],
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: '--font-bricolage-grotesque',
  subsets: ['latin'],
});

const jetBrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
});

const architectsDaughter = Architects_Daughter({
  weight: '400',
  variable: '--font-architects-daughter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://charcg.dev'),
  title: 'Charles — Software Engineer',
  description:
    'Portfolio of Charles, a software engineer in Jakarta designing and building full-stack web and mobile products.',
  openGraph: {
    title: 'Charles — Software Engineer',
    description:
      'Portfolio of Charles, a software engineer in Jakarta designing and building full-stack web and mobile products.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Charles — Software Engineer',
    description:
      'Portfolio of Charles, a software engineer in Jakarta designing and building full-stack web and mobile products.',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSans.variable} ${bricolageGrotesque.variable} ${jetBrainsMono.variable} ${architectsDaughter.variable}`}
      >
        <a
          href="#main-content"
          className="sr-only fixed top-4 left-4 z-[100] rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground focus:not-sr-only focus:outline-2 focus:outline-offset-2 focus:outline-foreground"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
