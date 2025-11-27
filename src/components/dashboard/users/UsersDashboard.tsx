'use client';

import { useEffect, useMemo, useState } from 'react';
import type { UserListItem } from '@/types/users';
import { UsersTable } from './UsersTable';
import { UserDetailDrawer } from './UserDetailDrawer';

type SelectedUser = {
  id: string;
  fullName: string | null;
} | null;

export function UsersDashboard() {
  const [users, setUsers] = useState<UserListItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<SelectedUser>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  useEffect(() => {
    async function loadUsers() {
      try {
        setIsLoading(true);
        setError(null);

        const res = await fetch('/api/admin/users/list');

        if (!res.ok) {
          throw new Error(`Failed to load users list: ${res.status}`);
        }

        const json = (await res.json()) as { users: UserListItem[] };
        setUsers(json.users ?? []);
      } catch (err) {
        console.error('[UsersDashboard] Failed to load users list', err);
        setError('خطا در دریافت فهرست کاربران');
      } finally {
        setIsLoading(false);
      }
    }

    loadUsers();
  }, []);

  const summary = useMemo(() => {
    const totalUsers = users?.length ?? 0;
    const totalTests =
      users?.reduce((sum, user) => sum + (Number.isFinite(user.testsCount) ? user.testsCount : 0), 0) ??
      0;
    const avgTests = totalUsers > 0 ? (totalTests / totalUsers).toFixed(1) : '0.0';

    return {
      totalUsers,
      totalTests,
      avgTests,
    };
  }, [users]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-base font-semibold text-foreground">کاربران</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            فهرست کاربرانی که حداقل یک تست انجام داده‌اند.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-xl border px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted">
            همه کاربران
          </button>
          <button className="rounded-xl border px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted">
            بازه ۳۰ روزه
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-600">تعداد کل کاربران</p>
          <p className="mt-2 text-lg text-gray-900">{summary.totalUsers}</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-600">تعداد کل تست‌های انجام شده</p>
          <p className="mt-2 text-lg text-gray-900">{summary.totalTests}</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-600">میانگین تست به ازای کاربر</p>
          <p className="mt-2 text-lg text-gray-900">{summary.avgTests}</p>
        </div>
      </div>

      <UsersTable
        users={users}
        isLoading={isLoading}
        error={error}
        onSelectUser={(user) => {
          setSelectedUser({ id: user.userId, fullName: user.fullName });
          setIsDetailOpen(true);
        }}
      />

      <UserDetailDrawer
        open={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        user={selectedUser}
      />
    </div>
  );
}
