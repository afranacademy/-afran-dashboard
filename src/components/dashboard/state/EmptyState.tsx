'use client';

type EmptyStateProps = {
  title: string;
  description?: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 text-sm text-gray-700">
      <p className="font-medium text-gray-900">{title}</p>
      {description ? <p className="mt-2 text-gray-600 text-xs">{description}</p> : null}
    </div>
  );
}
