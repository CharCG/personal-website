import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa6';

import { CopyEmailButton } from '@/shared/components/layout/copy-email-button';
import { SocialLinks } from '@/shared/components/social-links';
import { emailContact, githubContact, linkedinContact } from '@/shared/data/contacts';
import { navigationItems } from '@/shared/data/navigation';
import { projects } from '@/shared/data/projects';
import { motionStagger } from '@/shared/motion/config';
import { Reveal } from '@/shared/motion/reveal';

const emailAddress = emailContact.link.replace(/^mailto:/, '');
const footerLinkClassName =
  'inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors duration-200 ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface text-foreground md:mt-20 lg:mt-24">
      <div className="mx-auto max-w-content px-6 pt-12 md:px-6 md:pt-16 lg:px-8">
        <Reveal className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          <div>
            <Link
              href="/"
              className="inline-block text-xl font-semibold tracking-[-0.03em] text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
            >
              Charles
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Software Engineer <span aria-hidden="true">—</span> An Engineer Who Designs
            </p>
            <SocialLinks
              className="mt-6 -ml-2 flex items-center gap-2"
              linkClassName="text-xl text-muted-foreground hover:bg-secondary hover:text-foreground"
            />
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Navigation</h2>
            <ul className="mt-4 space-y-2">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClassName}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={footerLinkClassName}>
                  Get Resume
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Projects</h2>
            <ul className="mt-4 space-y-2">
              {projects.slice(0, 5).map((project) => (
                <li key={project.slug}>
                  <Link href={`/projects/${project.slug}`} className={footerLinkClassName}>
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Connect</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href={emailContact.link}
                  className="group inline-flex min-h-10 items-center gap-2 text-sm font-medium text-foreground transition-opacity duration-200 ease-out hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  Let’s Connect
                  <FaArrowRight
                    aria-hidden="true"
                    className="text-xs transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1"
                  />
                </Link>
              </li>
              <li>
                <Link
                  href={githubContact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClassName}
                >
                  GitHub
                </Link>
              </li>
              <li>
                <Link
                  href={linkedinContact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClassName}
                >
                  LinkedIn
                </Link>
              </li>
            </ul>
            <div className="mt-4">
              <CopyEmailButton email={emailAddress} />
            </div>
          </div>
        </Reveal>

        <Reveal
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center text-xs text-muted-foreground sm:flex-row sm:text-left md:mt-16"
          delay={motionStagger}
        >
          <p>© {new Date().getFullYear()} Charles. All rights reserved.</p>
          <p>A curious mind. A kinder internet.</p>
        </Reveal>
      </div>

      <div aria-hidden="true" className="mx-auto mt-8 max-w-content overflow-hidden px-6 md:mt-12 lg:px-8">
        <p className="translate-y-[12%] select-none text-center text-[clamp(4.5rem,21vw,17.5rem)] font-bold leading-[0.82] tracking-[-0.06em] text-foreground/[0.08]">
          Charles
        </p>
      </div>
    </footer>
  );
}
