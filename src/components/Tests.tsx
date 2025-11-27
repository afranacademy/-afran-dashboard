import { tests } from '../data/mockData';
import type { DateRange } from '../App';
import { ChevronLeft, TrendingUp } from 'lucide-react';

interface TestsProps {
  onSelectTest: (testId: string) => void;
  dateRange: DateRange;
}

export function Tests({ onSelectTest, dateRange }: TestsProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900">تست‌ها</h2>
        <p className="text-gray-600 mt-1">لیست تمام آزمون‌های موجود و آمار آنها</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {tests.map((test) => {
          const level1Percent = Math.round((test.levels.level1 / 100) * 100);
          const level2Percent = Math.round((test.levels.level2 / 100) * 100);
          const level3Percent = Math.round((test.levels.level3 / 100) * 100);

          return (
            <div
              key={test.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onSelectTest(test.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-gray-900">{test.title}</h3>
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm">
                      {test.totalSubmissions} شرکت‌کننده
                    </span>
                  </div>
                  <p className="text-gray-600 mt-2">{test.description}</p>

                  <div className="mt-4 grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-gray-500 text-sm">میانگین نمره</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-gray-900">{test.averageScore}</p>
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">سطح پایین</p>
                      <p className="text-green-600 mt-1">{level1Percent}%</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">سطح بالا</p>
                      <p className="text-red-600 mt-1">{level3Percent}%</p>
                    </div>
                  </div>

                  {/* Level Distribution Bar */}
                  <div className="mt-4">
                    <p className="text-gray-500 text-sm mb-2">توزیع سطوح</p>
                    <div className="flex h-3 rounded-full overflow-hidden">
                      <div
                        className="bg-green-500"
                        style={{ width: `${level1Percent}%` }}
                        title={`سطح ۱: ${level1Percent}%`}
                      ></div>
                      <div
                        className="bg-orange-500"
                        style={{ width: `${level2Percent}%` }}
                        title={`سطح ۲: ${level2Percent}%`}
                      ></div>
                      <div
                        className="bg-red-500"
                        style={{ width: `${level3Percent}%` }}
                        title={`سطح ۳: ${level3Percent}%`}
                      ></div>
                    </div>
                  </div>
                </div>

                <ChevronLeft className="w-5 h-5 text-gray-400 mr-4" />
              </div>
            </div>
          );
        })}
      </div>

      {tests.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-500">هنوز تستی ایجاد نشده است</p>
        </div>
      )}
    </div>
  );
}
