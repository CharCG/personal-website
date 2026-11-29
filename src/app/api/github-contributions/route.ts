import { NextResponse } from 'next/server';

import { getGitHubContributions } from '@/features/about/server/github-contributions';
import { githubContact } from '@/shared/data/contacts';

const cacheHeaders = {
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
};

export async function GET() {
  if (!process.env.GITHUB_TOKEN) {
    return NextResponse.json({ error: 'GitHub integration is not configured.' }, { status: 503 });
  }

  try {
    const contributions = await getGitHubContributions(githubContact.name);
    return NextResponse.json(contributions, { headers: cacheHeaders });
  } catch {
    return NextResponse.json({ error: 'Unable to fetch GitHub contributions.' }, { status: 503 });
  }
}
