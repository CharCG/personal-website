import './globals.css';

import type { Metadata } from 'next';
import { Instrument_Sans, JetBrains_Mono } from 'next/font/google';

import { MotionProvider } from '@/shared/motion/motion-provider';

const instrumentSans = Instrument_Sans({
  variable: '--font-instrument-sans',
  subsets: ['latin'],
});

const jetBrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://charcg.dev'),
  title: 'Charles — Software Engineer',
  description: 'A personal website for Charles.',
  openGraph: {
    title: 'Charles — Software Engineer',
    description: 'A personal website for Charles.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Charles — Software Engineer',
    description: 'A personal website for Charles.',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${jetBrainsMono.variable}`}>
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
