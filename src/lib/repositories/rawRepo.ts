import { supabaseAdmin } from '@/lib/supabaseAdmin'
import type { RawResponseApiResponse, RawResponseRow } from '@/types/raw'

type RawQueryParams = {
  from: string | null
  to: string | null
  testSlug: string | null
  level: string | null
  search?: string | null
  page: number
  pageSize: number
}

export async function fetchRawResponses(
  params: RawQueryParams
): Promise<RawResponseApiResponse> {
  const { from, to, testSlug, level, search, page, pageSize } = params

  const offset = (page - 1) * pageSize
  const toIndex = offset + pageSize - 1

  let query = supabaseAdmin.from('v_raw_data_clean').select('*', { count: 'exact' })

  if (from) {
    query = query.gte('result_created_at', from)
  }

  if (to) {
    query = query.lte('result_created_at', to)
  }

  if (testSlug) {
    query = query.eq('test_slug', testSlug)
  }

  if (level && level !== 'all') {
    query = query.eq('result_category', level)
  }

  if (search && search.trim() !== '') {
    const pattern = `%${search.trim()}%`
    query = query.or(
      `user_full_name.ilike.${pattern},user_phone.ilike.${pattern},test_title.ilike.${pattern},question_text.ilike.${pattern}`,
    )
  }

  query = query
    .order('result_created_at', { ascending: false })
    .order('question_number', { ascending: true })
    .range(offset, toIndex)

  const { data, error, count } = await query

  if (error) {
    console.error('[fetchRawResponses] Supabase error:', error)
    throw new Error('Failed to fetch raw test responses')
  }

  const rows: RawResponseRow[] = (data ?? []).map((row: any) => ({
    resultId: row.result_id,
    resultCreatedAt: row.result_created_at,
    userId: row.user_id,
    userFullName: row.user_full_name,
    userPhone: row.user_phone,
    testId: row.test_id,
    testSlug: row.test_slug,
    testTitle: row.test_title,
    totalScore: row.total_score,
    resultCategory: row.result_category,
    answerId: row.answer_id,
    questionId: row.question_id,
    questionNumber: row.question_number,
    questionText: row.question_text,
    choiceId: row.choice_id,
    choiceLabel: row.choice_label,
    choiceValue: row.choice_value,
    answerValue: row.answer_value,
  }))

  return {
    totalCount: count ?? 0,
    page,
    pageSize,
    rows,
  }
}

/**
 * Convert raw rows to CSV string.
 * Used by the API route when format=csv.
 */
export function rawResponsesToCsv(rows: RawResponseRow[]): string {
  const header = [
    'result_created_at',
    'user_full_name',
    'user_phone',
    'test_slug',
    'test_title',
    'question_number',
    'question_text',
    'choice_label',
    'answer_value',
    'result_category',
    'total_score',
  ]

  const lines = rows.map((row) => {
    const cols = [
      row.resultCreatedAt,
      row.userFullName ?? '',
      row.userPhone ?? '',
      row.testSlug,
      row.testTitle,
      row.questionNumber.toString(),
      row.questionText.replace(/"/g, '""'),
      row.choiceLabel ? row.choiceLabel.replace(/"/g, '""') : '',
      row.answerValue != null ? String(row.answerValue) : '',
      row.resultCategory ?? '',
      row.totalScore != null ? String(row.totalScore) : '',
    ]

    // wrap each column in double quotes to be safe
    return cols.map((c) => `"${c}"`).join(',')
  })

  return [header.join(','), ...lines].join('\n')
}
