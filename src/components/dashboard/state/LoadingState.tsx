'use client';

export function LoadingState({ message }: { message?: string }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 text-sm text-gray-600">
      {message ?? 'در حال بارگذاری...'}
    </div>
  );
}
