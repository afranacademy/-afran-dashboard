import { NextResponse } from 'next/server';
import { fetchOverviewRaw } from '@/lib/repositories/testsOverviewRepo';
import type { OverviewResponse } from '@/types/overview';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const fromParam = searchParams.get('from');
    const toParam = searchParams.get('to');

    let from: Date | null = null;
    let to: Date | null = null;

    if (fromParam) {
      const d = new Date(fromParam);
      if (!isNaN(d.getTime())) from = d;
    }

    if (toParam) {
      const d = new Date(toParam);
      if (!isNaN(d.getTime())) to = d;
    }

    // Default to last 30 days if both missing
    if (!from && !to) {
      to = new Date();
      from = new Date(to.getTime() - 30 * 24 * 60 * 60 * 1000);
    }

    const raw = await fetchOverviewRaw({ from, to });

    const avgTestsPerUser =
      raw.uniqueUsers > 0 ? raw.totalTests / raw.uniqueUsers : 0;

    const response: OverviewResponse = {
      ...raw,
      avgTestsPerUser,
    };

    return NextResponse.json(response, { status: 200 });
  } catch (err) {
    console.error('[overview] Failed to load overview data:', err);
    return NextResponse.json(
      { error: 'Failed to load overview data' },
      { status: 500 },
    );
  }
}
