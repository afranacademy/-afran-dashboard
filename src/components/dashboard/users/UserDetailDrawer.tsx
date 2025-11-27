'use client';

import { useEffect, useState } from 'react';
import type { UserDetailResponse } from '@/types/users';

type UserDetailDrawerProps = {
  open: boolean;
  onClose: () => void;
  user: { id: string; fullName: string | null } | null;
};

export function UserDetailDrawer({ open, onClose, user }: UserDetailDrawerProps) {
  const [detail, setDetail] = useState<UserDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !user) {
      return;
    }

    async function loadDetail() {
      try {
        setIsLoading(true);
        setError(null);
        setDetail(null);

        const res = await fetch(`/api/admin/users/${encodeURIComponent(user.id)}/detail`);
        const json = (await res.json()) as UserDetailResponse | { error?: string; details?: string };

        if (!res.ok) {
          const detailMsg =
            (json as any)?.details ||
            (json as any)?.error ||
            `Failed to load user detail: ${res.status}`;
          throw new Error(detailMsg);
        }

        setDetail(json as UserDetailResponse);
      } catch (err) {
        console.error('[UserDetailDrawer] Failed to load detail', err);
        setError(err instanceof Error ? err.message : 'خطا در دریافت جزئیات کاربر');
      } finally {
        setIsLoading(false);
      }
    }

    loadDetail();
  }, [open, user]);

  if (!open || !user) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full border-l bg-background/95 shadow-xl backdrop-blur-sm md:w-[420px] lg:w-[480px]">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div>
          <p className="text-xs text-muted-foreground">جزئیات کاربر</p>
          <h2 className="text-sm font-semibold text-foreground">
            {user.fullName || 'کاربر بدون نام'}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
        >
          بستن
        </button>
      </div>

      <div className="flex h-[calc(100%-49px)] flex-col overflow-y-auto px-4 py-4">
        {isLoading && (
          <div className="space-y-3 text-xs text-muted-foreground">
            <p>در حال بارگذاری جزئیات کاربر...</p>
            <div className="h-20 rounded-2xl bg-muted" />
            <div className="h-32 rounded-2xl bg-muted" />
          </div>
        )}

        {!isLoading && error && (
          <div className="rounded-2xl border border-destructive/40 bg-destructive/5 p-4 text-xs text-destructive">
            {error}
          </div>
        )}

        {!isLoading && !error && detail && (
          <div className="space-y-4">
            <div className="rounded-2xl border bg-card p-4 text-xs">
              <p className="mb-1 text-[11px] text-muted-foreground">مشخصات کاربر</p>
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">نام</span>
                  <span className="font-medium">
                    {detail.user.fullName || 'بدون نام'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">شماره موبایل</span>
                  <span className="font-mono text-[11px]">
                    {detail.user.phone || 'نامشخص'}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border bg-card p-4 text-xs">
              <p className="mb-2 text-[11px] text-muted-foreground">تست‌های انجام‌شده</p>
              {detail.results.length === 0 ? (
                <p className="text-[11px] text-muted-foreground">
                  هیچ تستی برای این کاربر یافت نشد.
                </p>
              ) : (
                <div className="space-y-2">
                  {detail.results.map((r) => (
                    <div
                      key={r.resultId}
                      className="flex flex-col gap-1 rounded-xl border px-3 py-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium">
                          {r.testTitle}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {new Date(r.resultCreatedAt).toLocaleString('fa-IR')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px]">
                          نمره: <span className="font-semibold">{r.totalScore}</span>
                        </span>
                        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] text-blue-700">
                          {r.resultCategory}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
