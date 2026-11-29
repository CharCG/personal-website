import { NextResponse } from 'next/server';

import { getMonkeytypeSummary } from '@/features/about/server/monkeytype';

const cacheHeaders = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
};

export async function GET() {
  if (!process.env.MONKEYTYPE_APE_KEY) {
    return NextResponse.json({ error: 'Monkeytype integration is not configured.' }, { status: 503 });
  }

  try {
    const summary = await getMonkeytypeSummary();
    return NextResponse.json(summary, { headers: cacheHeaders });
  } catch {
    return NextResponse.json({ error: 'Unable to fetch Monkeytype stats.' }, { status: 503 });
  }
}
