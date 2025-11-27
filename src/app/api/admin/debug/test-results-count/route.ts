import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'

export const runtime = 'nodejs'

export async function GET() {
  try {
    const { count, error } = await supabaseAdmin
      .from('test_results')
      .select('*', { count: 'exact', head: true })

    if (error) {
      console.error('[debug] Supabase error:', error)
      return NextResponse.json({ error: 'Supabase query failed' }, { status: 500 })
    }

    return NextResponse.json({ totalTests: count ?? 0 })
  } catch (err) {
    console.error('[debug] Unexpected error:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
