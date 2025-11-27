import { useEffect, useMemo, useState } from 'react';
import type { TestDetailResponse } from '@/types/tests';

type TestDetailDrawerProps = {
  open: boolean;
  onClose: () => void;
  testSlug: string | null;
};

export function TestDetailDrawer({ open, onClose, testSlug }: TestDetailDrawerProps) {
  const [detail, setDetail] = useState<TestDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !testSlug) return;

    async function loadDetail() {
      try {
        setIsLoading(true);
        setError(null);
        setDetail(null);

        const res = await fetch(`/api/admin/tests/${encodeURIComponent(testSlug)}/detail`);

        if (!res.ok) {
          throw new Error(`Failed to load test detail: ${res.status}`);
        }

        const json = (await res.json()) as TestDetailResponse;
        setDetail(json);
      } catch (err) {
        console.error('[TestDetailDrawer] Failed to load detail', err);
        setError('خطا در دریافت جزئیات تست');
      } finally {
        setIsLoading(false);
      }
    }

    loadDetail();
  }, [open, testSlug]);

  const levelSummary = useMemo(() => {
    if (!detail) return null;
    return detail.stats.levelDistribution.map((item) => ({
      ...item,
      color:
        item.category === 'high'
          ? 'bg-red-50 text-red-700'
          : item.category === 'medium'
            ? 'bg-amber-50 text-amber-700'
            : 'bg-green-50 text-green-700',
    }));
  }, [detail]);

  if (!open) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full border-l bg-white/95 shadow-xl backdrop-blur-sm md:w-[420px] lg:w-[480px]">
      <div className="flex items-center justify-between border-b px-5 py-4">
        <div>
          <p className="text-xs text-gray-500">جزئیات تست</p>
          <h3 className="text-gray-900">
            {detail?.test.title || testSlug || 'در حال بارگذاری...'}
          </h3>
        </div>
        <button
          type="button"
          className="rounded-full border px-3 py-1 text-xs text-gray-600 hover:bg-gray-100"
          onClick={onClose}
        >
          بستن
        </button>
      </div>

      <div className="h-[calc(100%-64px)] overflow-y-auto px-5 py-4">
        {isLoading && (
          <div className="space-y-3 text-sm text-gray-600">
            <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
            <div className="h-24 animate-pulse rounded-lg bg-gray-100" />
            <div className="h-36 animate-pulse rounded-lg bg-gray-100" />
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {!isLoading && !error && detail && (
          <div className="space-y-5">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-gray-200 bg-white p-3">
                <p className="text-xs text-gray-500">کل اجراها</p>
                <p className="mt-2 text-lg text-gray-900">{detail.stats.totalRuns}</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-3">
                <p className="text-xs text-gray-500">کاربران یکتا</p>
                <p className="mt-2 text-lg text-gray-900">{detail.stats.uniqueUsers}</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-3">
                <p className="text-xs text-gray-500">میانگین نمره</p>
                <p className="mt-2 text-lg text-gray-900">
                  {Number.isFinite(detail.stats.avgScore)
                    ? detail.stats.avgScore.toFixed(1)
                    : '-'}
                </p>
              </div>
            </div>

            {/* Level distribution */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-gray-900">توزیع سطح‌ها</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {levelSummary?.map((item) => (
                  <span
                    key={item.category}
                    className={`rounded-full px-3 py-1 ${item.color}`}
                  >
                    {item.category}: {item.count}
                  </span>
                )) || <span className="text-gray-500">داده‌ای موجود نیست</span>}
              </div>
            </div>

            {/* Daily trend */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-gray-900">روند تست‌ها</p>
              </div>
              <div className="space-y-2 text-xs text-gray-700">
                {detail.daily.length === 0 && (
                  <p className="text-gray-500">داده‌ای موجود نیست</p>
                )}
                {detail.daily.map((d) => (
                  <div
                    key={d.day}
                    className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"
                  >
                    <span>{d.day}</span>
                    <span className="font-medium text-gray-900">{d.count} اجرا</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Question averages */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-gray-900">میانگین نمرهٔ سؤال‌ها</p>
              </div>
              <div className="space-y-2 text-xs text-gray-700">
                {detail.questionAverages.length === 0 && (
                  <p className="text-gray-500">داده‌ای موجود نیست</p>
                )}
                {detail.questionAverages.map((q) => (
                  <div
                    key={q.questionId}
                    className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-900">
                        سؤال {q.questionNumber}: {q.questionText}
                      </span>
                      <span className="font-medium text-gray-900">
                        {Number.isFinite(q.avgValue) ? q.avgValue.toFixed(1) : '-'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent results */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-gray-900">آخرین نتایج</p>
              </div>
              <div className="space-y-2 text-xs text-gray-700">
                {detail.recentResults.length === 0 && (
                  <p className="text-gray-500">داده‌ای موجود نیست</p>
                )}
                {detail.recentResults.map((r) => (
                  <div
                    key={r.resultId}
                    className="grid grid-cols-2 gap-2 rounded-lg border border-gray-100 bg-gray-50 px-3 py-2"
                  >
                    <div>
                      <p className="text-gray-900">{r.fullName || 'نامشخص'}</p>
                      <p className="text-gray-500 text-[11px]">{r.phone || '-'}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">{r.totalScore} امتیاز</p>
                      <p className="text-gray-500 text-[11px]">
                        {r.category} - {new Date(r.createdAt).toLocaleDateString('fa-IR')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
