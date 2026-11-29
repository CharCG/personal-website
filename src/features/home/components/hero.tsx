import Link from 'next/link';
import { FaArrowDown, FaArrowRight, FaArrowUpRightFromSquare, FaFile } from 'react-icons/fa6';

import { InteractiveMascot } from '@/shared/components/mascot/interactive-mascot';
import { SocialLinks } from '@/shared/components/social-links';
import { ButtonLink } from '@/shared/components/ui/button-link';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col justify-between overflow-x-clip bg-background pt-28 md:pt-36 lg:pt-40"
    >
      <div className="relative z-10 mx-auto w-full max-w-content px-6 pb-8 text-center md:pb-12 lg:px-8">
        <p className="hero-enter text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          Software Engineer
        </p>
        <h1 className="hero-enter hero-enter-name mt-4 text-4xl font-bold leading-none tracking-[-0.04em] md:text-5xl lg:text-display">
          Charles
        </h1>
        <p className="hero-enter hero-enter-role mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg lg:text-xl">
          Software engineer in Jakarta designing and building thoughtful web and mobile products.
        </p>
      </div>

      <div className="hero-stage">
        <div className="hero-mascot relative z-10 mx-auto">
          <div className="hero-enter hero-enter-mascot relative h-full w-full">
            <InteractiveMascot className="h-full w-full cursor-pointer" />
          </div>
        </div>

        <div className="hero-surface z-20 pt-10 pb-8 md:pt-14 md:pb-10">
          <div className="mx-auto w-full max-w-content px-6 lg:px-8">
            <div className="hero-enter hero-enter-actions mx-auto flex max-w-xl flex-col items-stretch gap-4 sm:flex-row sm:justify-center md:gap-6">
              <ButtonLink href="/projects" size="lg">
                View Projects
                <FaArrowRight
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1"
                />
              </ButtonLink>
              <ButtonLink
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get Resume (opens PDF in new tab)"
                variant="secondary"
                size="lg"
              >
                <FaFile aria-hidden="true" />
                Get Resume
                <FaArrowUpRightFromSquare aria-hidden="true" className="text-xs text-muted-foreground" />
              </ButtonLink>
            </div>

            <SocialLinks
              className="hero-enter hero-enter-socials mt-6 flex justify-center gap-4 md:mt-8"
              linkClassName="text-2xl text-primary hover:bg-secondary md:text-3xl"
            />

            <div className="mt-6 flex justify-center md:mt-8">
              <Link
                href="#skills"
                className="hero-enter hero-enter-scroll inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-200 ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                Scroll
                <FaArrowDown className="hero-scroll-icon" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
