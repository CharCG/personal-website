import { NextResponse } from 'next/server';

import { getRecentlyPlayed } from '@/features/about/server/spotify';

const cacheHeaders = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
};

export async function GET() {
  if (!process.env.SPOTIFY_CLIENT_ID || !process.env.SPOTIFY_CLIENT_SECRET || !process.env.SPOTIFY_REFRESH_TOKEN) {
    return NextResponse.json({ error: 'Spotify integration is not configured.' }, { status: 503 });
  }

  try {
    const recentlyPlayed = await getRecentlyPlayed();
    return NextResponse.json(recentlyPlayed, { headers: cacheHeaders });
  } catch {
    return NextResponse.json({ error: 'Unable to fetch Spotify recently played.' }, { status: 503 });
  }
}
