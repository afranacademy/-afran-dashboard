import { supabaseAdmin } from '@/lib/supabaseAdmin';
import type { OverviewRawResponse } from '@/types/overview';

export type OverviewDateRange = {
  from: Date | null;
  to: Date | null;
};

export async function fetchOverviewRaw(
  range: OverviewDateRange,
): Promise<OverviewRawResponse> {
  const _from = range.from ? range.from.toISOString() : null;
  const _to = range.to ? range.to.toISOString() : null;

  const { data, error } = await supabaseAdmin.rpc('fn_dashboard_overview', {
    _from,
    _to,
  });

  if (error) {
    console.error('[fetchOverviewRaw] Supabase error:', error);
    throw new Error('Failed to fetch overview data from Supabase');
  }

  if (!data) {
    throw new Error('No data returned from fn_dashboard_overview');
  }

  return data as OverviewRawResponse;
}
