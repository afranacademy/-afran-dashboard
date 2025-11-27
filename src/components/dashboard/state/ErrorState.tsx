'use client';

type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
};

export function ErrorState({ title, description, onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 text-sm text-gray-700">
      <p className="font-medium text-red-600">{title ?? 'خطا در بارگذاری داده‌ها'}</p>
      {description ? <p className="mt-2 text-gray-600 text-xs">{description}</p> : null}
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-md border px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50"
        >
          تلاش مجدد
        </button>
      ) : null}
    </div>
  );
}
