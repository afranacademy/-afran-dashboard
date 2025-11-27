import { supabaseAdmin } from '@/lib/supabaseAdmin'
import type { UserDetailResponse, UserListItem } from '@/types/users'

export async function fetchUsersList(
  from: string | null,
  to: string | null,
  search: string | null
): Promise<UserListItem[]> {
  const { data, error } = await supabaseAdmin.rpc(
    'fn_dashboard_users_list',
    {
      _from: from,
      _to: to,
      _search: search
    }
  )

  if (error) {
    console.error('[fetchUsersList] RPC error:', error)
    throw new Error('Failed to load users list')
  }

  return (data ?? []).map((row: any) => ({
    userId: row.user_id,
    fullName: row.full_name,
    phone: row.phone,
    firstTestAt: row.first_test_at,
    lastTestAt: row.last_test_at,
    testsCount: row.tests_count,
    lastLevel: row.last_level,
  }))
}

export async function fetchUserDetail(userId: string): Promise<UserDetailResponse> {
  if (!userId) {
    console.error('[fetchUserDetail] Missing userId');
    throw new Error('User ID is required');
  }

  const { data, error } = await supabaseAdmin.rpc(
  'fn_dashboard_user_detail_v2',
  { _user_id: userId },
)

  if (error) {
    console.error('[fetchUserDetail] Supabase error', error)
    throw new Error(error.message || 'Failed to load user detail')
  }

  if (!data) {
    console.error('[fetchUserDetail] No data returned for userId', userId)
    throw new Error('User detail not found')
  }

  const mapped: UserDetailResponse = {
    user: {
      id: data.user?.id,
      phone: data.user?.phone ?? null,
      fullName: data.user?.full_name ?? null,
    },
    results: (data.results ?? []).map((item: any) => ({
      testId: item.test_id,
      resultId: item.result_id,
      testSlug: item.test_slug,
      testTitle: item.test_title,
      totalScore: item.total_score,
      resultCategory: item.result_category,
      resultCreatedAt: item.result_created_at,
    })),
  }

  return mapped
}
