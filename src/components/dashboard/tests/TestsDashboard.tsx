'use client';

import { useEffect, useMemo, useState } from 'react';
import type { TestListItem, TestsListResponse } from '@/types/tests';
import { TestsTable } from './TestsTable';
import { TestDetailDrawer } from './TestDetailDrawer';

type SelectedTest = {
  slug: string;
  title: string;
} | null;

export function TestsDashboard() {
  const [tests, setTests] = useState<TestListItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTest, setSelectedTest] = useState<SelectedTest>(null);

  useEffect(() => {
    async function loadTests() {
      try {
        setIsLoading(true);
        setError(null);

        const res = await fetch('/api/admin/tests/list');

        if (!res.ok) {
          throw new Error(`Failed to load tests list: ${res.status}`);
        }

        const json = (await res.json()) as TestsListResponse;
        setTests(json.items);
      } catch (err) {
        console.error('[TestsDashboard] Failed to load tests list', err);
        setError('خطا در دریافت فهرست تست‌ها');
      } finally {
        setIsLoading(false);
      }
    }

    loadTests();
  }, []);

  const summary = useMemo(() => {
    const totalRuns =
      tests?.reduce((sum, t) => sum + (Number.isFinite(t.totalRuns) ? t.totalRuns : 0), 0) ?? 0;
    const testsCount = tests?.length ?? 0;
    const avgScore =
      tests && tests.length > 0
        ? (
            tests.reduce((sum, t) => sum + (Number.isFinite(t.avgScore) ? t.avgScore : 0), 0) /
            tests.length
          ).toFixed(1)
        : '0.0';

    return { totalRuns, testsCount, avgScore };
  }, [tests]);

  return (
    <div className="flex flex-col gap-6">
      {/* Header / Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-gray-900">تست‌ها</h2>
          <p className="text-gray-600 mt-1 text-sm">مدیریت و مشاهده آمار تست‌های AFRAN</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-xl border px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted">
            همه تست‌ها
          </button>
          <button className="rounded-xl border px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted">
            بازه ۳۰ روزه
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">تعداد کل اجراها</p>
          <p className="mt-2 text-gray-900 text-lg">{summary.totalRuns}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">تعداد تست‌ها</p>
          <p className="mt-2 text-gray-900 text-lg">{summary.testsCount}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-600 text-sm">میانگین نمره کل تست‌ها</p>
          <p className="mt-2 text-gray-900 text-lg">{summary.avgScore}</p>
        </div>
      </div>

      {/* Table + Detail Drawer */}
      <div className="relative">
        <TestsTable
          items={tests ?? []}
          isLoading={isLoading}
          error={error}
          onSelectTest={(test) => setSelectedTest(test)}
        />
      </div>

      <TestDetailDrawer
        open={!!selectedTest}
        onClose={() => setSelectedTest(null)}
        testSlug={selectedTest?.slug ?? null}
      />
    </div>
  );
}
