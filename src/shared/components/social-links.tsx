import Link from 'next/link';

import { BrandIcon } from '@/shared/components/brand-icon';
import { contacts } from '@/shared/data/contacts';

type SocialLinksProps = {
  className?: string;
  linkClassName?: string;
};

export function SocialLinks({ className = '', linkClassName = '' }: SocialLinksProps) {
  return (
    <div className={className}>
      {contacts.map((contact) => {
        const isMailto = contact.link.startsWith('mailto:');

        return (
          <Link
            key={contact.platform}
            href={contact.link}
            target={isMailto ? undefined : '_blank'}
            rel={isMailto ? undefined : 'noopener noreferrer'}
            aria-label={contact.platform}
            title={contact.platform}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full transition-[background-color,opacity,transform] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current motion-safe:active:scale-95 ${linkClassName}`}
          >
            <BrandIcon icon={contact.icon} />
          </Link>
        );
      })}
    </div>
  );
}
