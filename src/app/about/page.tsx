import type { Metadata } from 'next';
import { FaArrowUpRightFromSquare, FaFile } from 'react-icons/fa6';

import { GitHubContributionsCard } from '@/features/about/components/github-contributions-card';
import { GlobeCard } from '@/features/about/components/globe-card';
import { MonkeytypeCard } from '@/features/about/components/monkeytype-card';
import { SpotifyCard } from '@/features/about/components/spotify-card';
import { Footer } from '@/shared/components/layout/footer';
import { Navbar } from '@/shared/components/layout/navbar';
import { SocialLinks } from '@/shared/components/social-links';
import { ButtonLink } from '@/shared/components/ui/button-link';
import { motionStagger } from '@/shared/motion/config';
import { Reveal } from '@/shared/motion/reveal';

export const metadata: Metadata = {
  title: 'About — Charles',
  description:
    'Learn more about Charles, a Jakarta-based software engineer who designs and builds web and mobile apps.',
};

export default function About() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main id="main-content" className="flex-1">
        <section className="mx-auto w-full min-w-0 max-w-content px-6 pt-32 md:px-6 md:pt-40 lg:px-8">
          <div className="grid gap-8 border-b border-border pb-8 md:pb-10 lg:grid-cols-2 lg:gap-16 lg:pb-12">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">About me</p>
              <h1 className="mt-4 max-w-xl text-heading-sm font-bold leading-tight tracking-[-0.04em] md:text-4xl lg:text-5xl">
                I care about the space between{' '}
                <em className="font-accent font-normal not-italic tracking-normal">useful</em> and{' '}
                <em className="font-accent font-normal not-italic tracking-normal">delightful</em>.
              </h1>
            </div>

            <div className="min-w-0 self-end">
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg lg:text-xl">
                <p>
                  I’m a Computer Science undergraduate in Jakarta who enjoys working where engineering structure meets
                  human interface craft.
                </p>
                <p className="text-base leading-relaxed md:text-lg">
                  From mobile apps in Flutter to full-stack web services in React, Next.js, and NestJS, I focus on
                  shipping clear, dependable software that feels effortless to use.
                </p>

                <div className="flex flex-col items-start gap-6 pt-4 sm:flex-row sm:items-center">
                  <ButtonLink
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Get Resume (opens PDF in new tab)"
                    className="w-full sm:w-auto"
                  >
                    <FaFile aria-hidden="true" />
                    Get Resume
                    <FaArrowUpRightFromSquare aria-hidden="true" className="text-xs opacity-75" />
                  </ButtonLink>
                  <SocialLinks
                    className="flex flex-wrap gap-4"
                    linkClassName="h-12 w-12 border border-border bg-surface text-xl text-foreground hover:border-foreground/30 hover:bg-secondary"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid min-w-0 auto-rows-fr gap-4 pt-8 md:grid-cols-2 md:pt-10 lg:pt-12">
            <Reveal className="h-full min-w-0" delay={motionStagger}>
              <GlobeCard />
            </Reveal>
            <Reveal className="h-full min-w-0" delay={motionStagger * 2}>
              <GitHubContributionsCard />
            </Reveal>
            <Reveal className="h-full min-w-0" delay={motionStagger * 3}>
              <SpotifyCard />
            </Reveal>
            <Reveal className="h-full min-w-0" delay={motionStagger * 4}>
              <MonkeytypeCard />
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
