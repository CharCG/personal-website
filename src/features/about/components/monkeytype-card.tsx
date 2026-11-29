'use client';

import { FaArrowRotateRight, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { siMonkeytype } from 'simple-icons';

import { useWidgetData } from '@/features/about/hooks/use-widget-data';
import type { MonkeytypeSummary } from '@/features/about/types/monkeytype';
import { BrandIcon } from '@/shared/components/brand-icon';
import { ButtonLink } from '@/shared/components/ui/button-link';
import { monkeytypeContact } from '@/shared/data/contacts';
import { CountUp } from '@/shared/motion/count-up';

function formatLanguage(language: string) {
  return language.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function MonkeytypeCard() {
  const { data: summary, isLoading, retry } = useWidgetData<MonkeytypeSummary>('/api/monkeytype');

  const personalBest = summary?.personalBest ?? null;
  const completedTests = summary?.completedTests ?? null;
  const hasStats = Boolean(personalBest || completedTests != null);

  return (
    <article className="flex h-full min-h-56 flex-col rounded-2xl border border-border bg-surface p-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">On Typing</p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em] md:text-2xl">Monkeytype Stats</h2>
        </div>
        <ButtonLink
          href={monkeytypeContact.link}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          size="sm"
          className="self-start whitespace-nowrap"
        >
          <BrandIcon icon={siMonkeytype} className="h-4 w-4 shrink-0" />
          View Profile
          <FaArrowUpRightFromSquare aria-hidden="true" className="text-xs text-muted-foreground" />
        </ButtonLink>
      </div>

      {hasStats ? (
        <div className="mt-6 flex flex-1 flex-col justify-between">
          {personalBest && (
            <div className="flex flex-wrap items-end gap-x-2 gap-y-2">
              <span className="font-mono text-4xl font-semibold leading-none tracking-[-0.04em]">
                <CountUp to={Math.round(personalBest.wpm)} />
              </span>
              <span className="text-sm text-muted-foreground">WPM</span>
              <span className="w-full text-sm text-muted-foreground">
                <span className="font-mono">{personalBest.duration}</span> seconds ·{' '}
                {formatLanguage(personalBest.language)}
              </span>
            </div>
          )}

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-muted-foreground">Accuracy</dt>
              <dd className="mt-2 font-mono text-sm font-semibold">
                {personalBest ? (
                  <>
                    <CountUp to={Math.round(personalBest.accuracy)} />%
                  </>
                ) : (
                  '—'
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Consistency</dt>
              <dd className="mt-2 font-mono text-sm font-semibold">
                {personalBest ? (
                  <>
                    <CountUp to={Math.round(personalBest.consistency)} />%
                  </>
                ) : (
                  '—'
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Tests</dt>
              <dd className="mt-2 font-mono text-sm font-semibold">
                {completedTests == null ? '—' : <CountUp to={completedTests} />}
              </dd>
            </div>
          </dl>
        </div>
      ) : isLoading ? (
        <div className="mt-6 flex flex-1 flex-col justify-end" role="status" aria-label="Loading typing stats">
          <span className="block h-10 w-32 rounded-lg bg-secondary motion-safe:animate-pulse" />
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div key={item} className="space-y-2">
                <span className="block h-3 w-16 rounded bg-secondary motion-safe:animate-pulse" />
                <span className="block h-4 w-12 rounded bg-secondary motion-safe:animate-pulse" />
              </div>
            ))}
          </div>
          <p className="sr-only">Loading typing stats…</p>
        </div>
      ) : (
        <div className="mt-6 flex flex-1 flex-col items-start justify-center gap-4 rounded-2xl bg-secondary p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Monkeytype typing stats are unavailable right now.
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
    </article>
  );
}
