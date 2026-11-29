import { FaArrowRight } from 'react-icons/fa6';

import { CopyEmailButton } from '@/shared/components/layout/copy-email-button';
import { SocialLinks } from '@/shared/components/social-links';
import { ButtonLink } from '@/shared/components/ui/button-link';
import { emailContact } from '@/shared/data/contacts';
import { motionStagger } from '@/shared/motion/config';
import { Reveal } from '@/shared/motion/reveal';

const emailAddress = emailContact.link.replace(/^mailto:/, '');

export function Footer() {
  return (
    <footer className="mt-12 bg-primary text-primary-foreground md:mt-16 lg:mt-20">
      <div className="mx-auto max-w-content px-6 py-10 md:px-6 md:py-12 lg:px-8">
        <Reveal className="grid justify-items-center gap-8 text-center md:grid-cols-2 md:justify-items-stretch md:text-left lg:gap-x-16">
          <div>
            <h2 className="text-xl font-semibold">Charles</h2>
            <p className="mt-2 text-sm text-primary-foreground/80">
              Software Engineer <span aria-hidden="true">—</span>{' '}
              <em className="font-accent font-normal not-italic">An Engineer Who Designs</em>
            </p>
            <SocialLinks
              className="mt-4 flex justify-center gap-2 md:-ml-2 md:justify-start"
              linkClassName="text-2xl text-primary-foreground hover:bg-primary-foreground/10"
            />
          </div>

          <div className="flex w-full flex-col items-center gap-4 md:items-end">
            <ButtonLink href={emailContact.link} variant="inverted">
              Let’s Connect
              <FaArrowRight
                aria-hidden="true"
                className="transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1"
              />
            </ButtonLink>
            <CopyEmailButton email={emailAddress} />
          </div>
        </Reveal>

        <Reveal
          className="mt-10 flex flex-col items-center gap-2 text-center text-xs text-primary-foreground/60 md:flex-row md:justify-between md:text-left"
          delay={motionStagger}
        >
          <p>© {new Date().getFullYear()} Charles. All rights reserved.</p>
          <p>A curious mind. A kinder internet.</p>
        </Reveal>
      </div>
    </footer>
  );
}
