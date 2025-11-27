import { supabaseAdmin } from '@/lib/supabaseAdmin';
import type {
  TestListItem,
  TestsListResponse,
  TestDetailResponse,
} from '@/types/tests';

export type DateRange = {
  from: Date | null;
  to: Date | null;
};

export async function fetchTestsList(
  range: DateRange,
): Promise<TestsListResponse> {
  const _from = range.from ? range.from.toISOString() : null;
  const _to = range.to ? range.to.toISOString() : null;

  const { data, error } = await supabaseAdmin.rpc(
    'fn_dashboard_tests_list',
    {
      _from,
      _to,
    },
  );

  if (error) {
    console.error('[fetchTestsList] Supabase error:', error);
    throw new Error('Failed to fetch tests list from Supabase');
  }

  const rows = (data ?? []) as Array<{
    test_id: string;
    test_slug: string;
    test_title: string;
    total_runs: number;
    unique_users: number;
    avg_score: number;
    level_low: number;
    level_medium: number;
    level_high: number;
  }>;

  const items: TestListItem[] = rows.map((row) => ({
    testId: row.test_id,
    slug: row.test_slug,
    title: row.test_title,
    totalRuns: Number(row.total_runs ?? 0),
    uniqueUsers: Number(row.unique_users ?? 0),
    avgScore: Number(row.avg_score ?? 0),
    levelLow: Number(row.level_low ?? 0),
    levelMedium: Number(row.level_medium ?? 0),
    levelHigh: Number(row.level_high ?? 0),
  }));

  return { items };
}

export async function fetchTestDetail(
  slug: string,
  range: DateRange,
): Promise<TestDetailResponse> {
  const _from = range.from ? range.from.toISOString() : null;
  const _to = range.to ? range.to.toISOString() : null;

  console.log('[fetchTestDetail] calling RPC with args:', {
    _test_slug: slug,
    _from,
    _to,
  });

  const { data, error } = await supabaseAdmin.rpc(
    'fn_dashboard_test_detail',
    {
      _test_slug: slug,
      _from,
      _to,
    },
  );

  if (error) {
    console.error('[fetchTestDetail] Supabase error:', error);
    const message =
      (error as any)?.message ||
      (error as any)?.hint ||
      'Supabase error while fetching test detail';
    throw new Error(message);
  }

  if (!data) {
    throw new Error('No data returned from fn_dashboard_test_detail');
  }

  return data as TestDetailResponse;
}
