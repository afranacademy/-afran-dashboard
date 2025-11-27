import { users, getSubmissionsByUserId } from '../data/mockData';
import type { DateRange } from '../App';
import { ChevronLeft, Calendar, FileText } from 'lucide-react';

interface UsersProps {
  onSelectUser: (userId: string) => void;
  dateRange: DateRange;
}

export function Users({ onSelectUser, dateRange }: UsersProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">کاربران</h2>
        <p className="text-gray-600 mt-1">لیست کاربرانی که تست داده‌اند</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-right py-3 px-6 text-gray-700">نام کامل</th>
              <th className="text-right py-3 px-6 text-gray-700">شماره موبایل</th>
              <th className="text-right py-3 px-6 text-gray-700">اولین تست</th>
              <th className="text-right py-3 px-6 text-gray-700">تعداد تست‌ها</th>
              <th className="text-right py-3 px-6 text-gray-700">جزئیات</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const userSubmissions = getSubmissionsByUserId(user.id);
              const hasHighLevel = userSubmissions.some((s) => s.level === 3);
              
              return (
                <tr
                  key={user.id}
                  className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                  onClick={() => onSelectUser(user.id)}
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="text-gray-900">{user.fullName}</p>
                        {hasHighLevel && (
                          <span className="text-xs text-red-600">نیاز به توجه</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{user.phone}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      {user.firstTestDate}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-900">{user.testsCount} تست</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <ChevronLeft className="w-5 h-5 text-gray-400" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-500">در این بازه زمانی کاربری وجود ندارد</p>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-500 text-sm">کل کاربران</p>
          <p className="text-gray-900 mt-1">{users.length} نفر</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-500 text-sm">کاربران فعال (۲+ تست)</p>
          <p className="text-gray-900 mt-1">{users.filter((u) => u.testsCount >= 2).length} نفر</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-gray-500 text-sm">میانگین تست به ازای کاربر</p>
          <p className="text-gray-900 mt-1">
            {(users.reduce((sum, u) => sum + u.testsCount, 0) / users.length).toFixed(1)}
          </p>
        </div>
      </div>
    </div>
  );
}
