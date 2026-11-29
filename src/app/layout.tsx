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
  title: 'Charles — Software Engineer',
  description: 'A personal website for Charles.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${jetBrainsMono.variable}`}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
