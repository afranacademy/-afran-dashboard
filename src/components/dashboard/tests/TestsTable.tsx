import type { TestListItem } from '@/types/tests';

type TestsTableProps = {
  items: TestListItem[];
  isLoading: boolean;
  error: string | null;
  onSelectTest: (test: { slug: string; title: string }) => void;
};

export function TestsTable({ items, isLoading, error, onSelectTest }: TestsTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {[...Array(3)].map((_, idx) => (
          <div
            key={idx}
            className="h-14 rounded-lg border border-gray-200 bg-gray-100 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-200 bg-white p-6 text-sm text-gray-600">
        هنوز هیچ تستی در این بازه زمانی انجام نشده است.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="grid grid-cols-7 items-center bg-gray-50 px-4 py-3 text-xs font-medium text-gray-600">
        <div className="col-span-2">عنوان تست</div>
        <div className="text-center">تعداد اجرا</div>
        <div className="text-center">کاربران یکتا</div>
        <div className="text-center">میانگین نمره</div>
        <div className="text-center">سطح‌ها</div>
        <div className="text-center" />
      </div>
      <div className="divide-y divide-gray-200">
        {items.map((item) => (
          <div
            key={item.slug}
            className="grid w-full cursor-pointer grid-cols-7 items-center px-4 py-3 text-right hover:bg-gray-50"
            onClick={() => onSelectTest({ slug: item.slug, title: item.title })}
          >
            <div className="col-span-2 text-sm text-gray-900 text-right hover:underline">
              {item.title}
            </div>
            <div className="text-center text-sm text-gray-900">{item.totalRuns}</div>
            <div className="text-center text-sm text-gray-900">{item.uniqueUsers}</div>
            <div className="text-center text-sm text-gray-900">
              {Number.isFinite(item.avgScore) ? item.avgScore.toFixed(1) : '-'}
            </div>
            <div className="flex items-center justify-center gap-1 text-[11px]">
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">
                پایین: {item.levelLow}
              </span>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-blue-700">
                متوسط: {item.levelMedium}
              </span>
              <span className="rounded-full bg-violet-50 px-2 py-0.5 text-violet-700">
                بالا: {item.levelHigh}
              </span>
            </div>
            <div className="text-center">
              <button
                type="button"
                className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTest({ slug: item.slug, title: item.title });
                }}
              >
                مشاهده جزئیات
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
