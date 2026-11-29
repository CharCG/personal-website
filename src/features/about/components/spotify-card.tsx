'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRotateRight } from 'react-icons/fa6';
import { siSpotify } from 'simple-icons';

import { useWidgetData } from '@/features/about/hooks/use-widget-data';
import type { SpotifyRecentlyPlayed } from '@/features/about/types/spotify';
import { BrandIcon } from '@/shared/components/brand-icon';

export function SpotifyCard() {
  const { data: recentlyPlayed, isLoading, retry } = useWidgetData<SpotifyRecentlyPlayed>('/api/spotify');

  const tracks = recentlyPlayed?.tracks ?? [];

  return (
    <article className="flex h-full min-h-56 flex-col rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">On Listening</p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em] md:text-2xl">Recently Listening</h2>
        </div>
        <BrandIcon icon={siSpotify} className="h-6 w-6 shrink-0 md:h-8 md:w-8" />
      </div>

      <div className="mt-auto pt-6">
        {isLoading ? (
          <div className="space-y-4" role="status" aria-label="Loading recent songs">
            {[0, 1].map((item) => (
              <div key={item} className="flex items-center gap-4">
                <span className="h-12 w-12 shrink-0 rounded-lg bg-secondary motion-safe:animate-pulse" />
                <span className="flex-1 space-y-2">
                  <span className="block h-4 w-2/3 rounded bg-secondary motion-safe:animate-pulse" />
                  <span className="block h-3 w-1/2 rounded bg-secondary motion-safe:animate-pulse" />
                </span>
              </div>
            ))}
            <p className="sr-only">Loading recent songs…</p>
          </div>
        ) : tracks.length > 0 ? (
          <ul
            className="space-y-2 py-2 md:max-h-40 md:scroll-py-2 md:overflow-y-auto md:overscroll-y-contain md:pr-2"
            aria-label="Recently played songs"
          >
            {tracks.map((track, index) => (
              <li key={`${track.href}-${index}`}>
                <Link
                  href={track.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-4 rounded-xl px-2 py-2 transition-colors duration-200 ease-out hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  {track.albumImage ? (
                    <Image
                      src={track.albumImage}
                      alt=""
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border">
                      <BrandIcon icon={siSpotify} className="h-5 w-5" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-foreground">{track.title}</span>
                    <span className="block truncate text-xs leading-relaxed text-muted-foreground">
                      {track.artists}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex min-h-28 flex-col items-start justify-center gap-4 rounded-2xl bg-secondary p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Spotify recent listening is unavailable right now.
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
