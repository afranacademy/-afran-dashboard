'use client';

import { useEffect, useState } from 'react';
import type { RawResponseApiResponse, RawResponseRow } from '@/types/raw';

export function RawDataView() {
  const [rows, setRows] = useState<RawResponseRow[]>([]);
  const [totalCount, setTotalCount] = useState(0);

  const [page, setPage] = useState(1);
  const [pageSize] = useState(50);

  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [testSlug, setTestSlug] = useState('');
  const [level, setLevel] = useState('');
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(false);

  async function loadData() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', page.toString());
      params.set('pageSize', pageSize.toString());

      if (from) params.set('from', from);
      if (to) params.set('to', to);
      if (testSlug) params.set('testSlug', testSlug);
      if (level) params.set('level', level);
      if (search) params.set('search', search);

      const res = await fetch(`/api/admin/raw?${params.toString()}`);
      const json: RawResponseApiResponse = await res.json();

      setRows(json.rows);
      setTotalCount(json.totalCount);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, from, to, testSlug, level, search]);

  function onExportCsv() {
    const params = new URLSearchParams();
    params.set('format', 'csv');

    if (from) params.set('from', from);
    if (to) params.set('to', to);
    if (testSlug) params.set('testSlug', testSlug);
    if (level) params.set('level', level);
    if (search) params.set('search', search);

    window.location.href = `/api/admin/raw?${params.toString()}`;
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="space-y-4 rounded-2xl border bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col">
            <label className="mb-1 text-sm">تست</label>
            <input
              placeholder="test slug"
              className="rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={testSlug}
              onChange={(e) => {
                setPage(1);
                setTestSlug(e.target.value);
              }}
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-sm">level</label>
            <select
              className="rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={level}
              onChange={(e) => {
                setPage(1);
                setLevel(e.target.value);
              }}
            >
              <option value="">همه</option>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-sm">از تاریخ</label>
            <input
              type="date"
              className="rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={from}
              onChange={(e) => {
                setPage(1);
                setFrom(e.target.value);
              }}
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-sm">تا تاریخ</label>
            <input
              type="date"
              className="rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={to}
              onChange={(e) => {
                setPage(1);
                setTo(e.target.value);
              }}
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-sm">جستجو (نام / موبایل / تست / سؤال)</label>
            <input
              placeholder="مثلاً 0912... یا نام کاربر"
              className="rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
            />
          </div>

          <div className="flex-1" />

          <button
            onClick={onExportCsv}
            className="rounded-full bg-purple-600 px-5 py-2 text-sm font-medium text-white hover:bg-purple-700"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="text-xs text-gray-500">تعداد ردیف‌ها: {totalCount}</div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs text-gray-600">
            <tr>
              <th className="px-3 py-2">تاریخ</th>
              <th className="px-3 py-2">نام</th>
              <th className="px-3 py-2">موبایل</th>
              <th className="px-3 py-2">تست</th>
              <th className="px-3 py-2">سوال</th>
              <th className="px-3 py-2">پاسخ</th>
              <th className="px-3 py-2">level</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="p-4 text-center text-sm text-gray-500">
                  در حال بارگذاری…
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-4 text-center text-sm text-gray-500">
                  داده‌ای یافت نشد
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const levelColor: Record<string, string> = {
                  low: 'bg-emerald-100 text-emerald-700',
                  medium: 'bg-amber-100 text-amber-700',
                  high: 'bg-rose-100 text-rose-700',
                };
                return (
                  <tr key={row.answerId} className="border-t text-xs">
                    <td className="whitespace-nowrap px-3 py-2">
                      {new Date(row.resultCreatedAt).toLocaleString('fa-IR')}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2">{row.userFullName ?? '-'}</td>
                    <td className="whitespace-nowrap px-3 py-2">{row.userPhone ?? '-'}</td>
                    <td className="whitespace-nowrap px-3 py-2">{row.testTitle}</td>
                    <td className="whitespace-nowrap px-3 py-2">{row.questionNumber}</td>
                    <td className="whitespace-nowrap px-3 py-2">{row.choiceLabel ?? row.answerValue}</td>
                    <td className="whitespace-nowrap px-3 py-2">
                      <span
                        className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          levelColor[row.resultCategory ?? ''] ?? 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {row.resultCategory ?? '-'}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          className="rounded-full border px-4 py-1.5 text-xs disabled:opacity-40"
        >
          قبلی
        </button>

        <div className="px-4 py-2 text-sm">صفحه {page}</div>

        <button
          disabled={page * pageSize >= totalCount}
          onClick={() => setPage((p) => p + 1)}
          className="rounded-full border px-4 py-1.5 text-xs disabled:opacity-40"
        >
          بعدی
        </button>
      </div>
    </div>
  );
}
