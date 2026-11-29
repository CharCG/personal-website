'use client';

import { useEffect, useRef } from 'react';
import { FaArrowRotateRight, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { siGithub } from 'simple-icons';

import { ContributionCalendar } from '@/features/about/components/contribution-calendar';
import { useWidgetData } from '@/features/about/hooks/use-widget-data';
import type { GitHubContributions } from '@/features/about/types/github';
import { BrandIcon } from '@/shared/components/brand-icon';
import { ButtonLink } from '@/shared/components/ui/button-link';
import { githubContact } from '@/shared/data/contacts';

export function GitHubContributionsCard() {
  const { data: contributions, isLoading, retry } = useWidgetData<GitHubContributions>('/api/github-contributions');
  const scrollRef = useRef<HTMLDivElement>(null);

  const hasCalendar = Boolean(contributions?.weeks.length);

  useEffect(() => {
    if (!hasCalendar || !scrollRef.current) return;
    scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
  }, [hasCalendar]);

  return (
    <article className="flex h-full min-w-0 max-w-full flex-col justify-between rounded-2xl border border-border bg-surface p-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Code Activity</p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em] md:text-2xl">GitHub Stats</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {hasCalendar && contributions ? (
              <>
                <span className="font-mono font-semibold text-foreground">{contributions.totalContributions}</span>{' '}
                contributions this year
              </>
            ) : (
              `Recent open-source activity from @${githubContact.name}`
            )}
          </p>
        </div>
        <ButtonLink
          href={githubContact.link}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          size="sm"
          className="self-start whitespace-nowrap"
        >
          <BrandIcon icon={siGithub} className="h-4 w-4 shrink-0" />
          View Profile
          <FaArrowUpRightFromSquare aria-hidden="true" className="text-xs text-muted-foreground" />
        </ButtonLink>
      </div>

      <div
        ref={scrollRef}
        className="mt-6 w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain rounded-xl pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        role={hasCalendar ? 'region' : undefined}
        aria-label={hasCalendar ? 'GitHub contribution calendar' : undefined}
        tabIndex={hasCalendar ? 0 : undefined}
      >
        {hasCalendar && contributions ? (
          <ContributionCalendar contributions={contributions} />
        ) : isLoading ? (
          <div className="rounded-2xl bg-secondary p-6" role="status" aria-label="Loading GitHub activity">
            <div className="grid grid-cols-12 gap-2">
              {Array.from({ length: 36 }).map((_, index) => (
                <span key={index} className="h-3 rounded-sm bg-border motion-safe:animate-pulse" />
              ))}
            </div>
            <p className="sr-only">Loading GitHub activity…</p>
          </div>
        ) : (
          <div className="flex min-h-36 flex-col items-center justify-center gap-4 rounded-2xl bg-secondary p-6 text-center">
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              GitHub activity is unavailable right now.
            </p>
            <button
              type="button"
              onClick={retry}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-200 ease-out hover:border-foreground/30 hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <FaArrowRotateRight aria-hidden="true" className="text-xs" />
              Try again
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
