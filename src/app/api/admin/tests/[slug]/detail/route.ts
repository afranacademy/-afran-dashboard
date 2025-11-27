import { NextResponse } from 'next/server';
import { fetchTestDetail } from '@/lib/repositories/testsRepo';
import type { TestDetailResponse } from '@/types/tests';

export const runtime = 'nodejs';

type RouteParams = {
  params: {
    slug: string;
  };
};

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { slug } = params;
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

    if (!from && !to) {
      to = new Date();
      from = new Date(to.getTime() - 30 * 24 * 60 * 60 * 1000);
    }

    console.log('[test-detail API] params:', {
      slug,
      from: from?.toISOString() ?? null,
      to: to?.toISOString() ?? null,
    });

    const detail: TestDetailResponse = await fetchTestDetail(slug, {
      from,
      to,
    });

    return NextResponse.json(detail, { status: 200 });
  } catch (err) {
    console.error('[test-detail API] Failed to load test detail:', err);
    const message =
      err instanceof Error ? err.message : 'Failed to load test detail';
    return NextResponse.json(
      {
        error: 'Failed to load test detail',
        details: message,
      },
      { status: 500 },
    );
  }
}
