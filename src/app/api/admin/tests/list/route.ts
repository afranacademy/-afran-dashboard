import { NextResponse } from 'next/server';
import { fetchTestsList } from '@/lib/repositories/testsRepo';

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

    if (!from && !to) {
      to = new Date();
      from = new Date(to.getTime() - 30 * 24 * 60 * 60 * 1000);
    }

    const list = await fetchTestsList({ from, to });

    return NextResponse.json(list, { status: 200 });
  } catch (err) {
    console.error('[tests-list] Failed to load tests list:', err);
    return NextResponse.json(
      { error: 'Failed to load tests list' },
      { status: 500 },
    );
  }
}
