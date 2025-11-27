import type { UserListItem } from '@/types/users';

type UsersTableProps = {
  users: UserListItem[] | null;
  isLoading: boolean;
  error: string | null;
  onSelectUser: (user: UserListItem) => void;
};

export function UsersTable({ users, isLoading, error, onSelectUser }: UsersTableProps) {
  if (isLoading) {
    return (
      <div className="rounded-2xl border bg-card p-4">
        <p className="text-xs text-muted-foreground">در حال بارگذاری فهرست کاربران...</p>
        <div className="mt-4 space-y-2">
          <div className="h-8 rounded bg-muted" />
          <div className="h-8 rounded bg-muted" />
          <div className="h-8 rounded bg-muted" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-destructive/40 bg-destructive/5 p-4">
        <p className="text-xs text-destructive">{error}</p>
      </div>
    );
  }

  if (!users || users.length === 0) {
    return (
      <div className="rounded-2xl border bg-card p-6 text-center">
        <p className="text-sm font-medium text-foreground">
          هنوز هیچ کاربری تستی انجام نداده است.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          به محض انجام تست توسط کاربران، فهرست اینجا نمایش داده می‌شود.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <table className="min-w-full border-separate border-spacing-0 text-left text-xs">
        <thead className="bg-muted/60">
          <tr className="text-[11px] text-muted-foreground">
            <th className="px-4 py-2 font-medium">نام</th>
            <th className="px-4 py-2 font-medium">شماره موبایل</th>
            <th className="px-4 py-2 font-medium">اولین تست</th>
            <th className="px-4 py-2 font-medium">آخرین تست</th>
            <th className="px-4 py-2 font-medium">تعداد تست</th>
            <th className="px-4 py-2 font-medium">آخرین سطح</th>
            <th className="px-4 py-2 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => {
            const isOdd = idx % 2 === 1;
            return (
              <tr
                key={user.userId}
                className={`cursor-pointer text-xs transition-colors hover:bg-muted/60 ${
                  isOdd ? 'bg-muted/20' : ''
                }`}
                onClick={() => onSelectUser(user)}
              >
                <td className="px-4 py-2">
                  {user.fullName || <span className="text-muted-foreground">بدون نام</span>}
                </td>
                <td className="px-4 py-2 font-mono text-[11px]">
                  {user.phone || <span className="text-muted-foreground">نامشخص</span>}
                </td>
                <td className="px-4 py-2">
                  {user.firstTestAt
                    ? new Date(user.firstTestAt).toLocaleString('fa-IR')
                    : '-'}
                </td>
                <td className="px-4 py-2">
                  {user.lastTestAt
                    ? new Date(user.lastTestAt).toLocaleString('fa-IR')
                    : '-'}
                </td>
                <td className="px-4 py-2">{user.testsCount}</td>
                <td className="px-4 py-2">
                  {user.lastLevel ? (
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] text-blue-700">
                      {user.lastLevel}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">-</span>
                  )}
                </td>
                <td className="px-4 py-2">
                  <button
                    type="button"
                    className="rounded-full border px-3 py-1 text-[11px] text-muted-foreground hover:bg-muted"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectUser(user);
                    }}
                  >
                    جزئیات
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
